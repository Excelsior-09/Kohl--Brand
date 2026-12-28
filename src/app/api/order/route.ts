import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface OrderPayload {
  orderId?: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  bundleTitle: string;
  bundleQty: number;
  selectedShades: string[]; // e.g., ["أسود فاحم", "بني دافئ", "أسود فاحم"]
  totalPrice: number;
  currency?: string;
}

function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  try {
    const body: OrderPayload = await request.json();

    const {
      fullName,
      phone,
      city,
      address,
      bundleTitle,
      bundleQty,
      selectedShades = [],
      totalPrice,
      currency = "MAD",
    } = body;

    // Basic validation
    if (!fullName || !phone || !city || !address) {
      return NextResponse.json(
        { success: false, error: "المرجو ملء جميع الخانات المطلوبة." },
        { status: 400 }
      );
    }

    const orderId =
      body.orderId || `KH-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toLocaleString("en-GB", {
      timeZone: "Africa/Casablanca",
    });

    // Format per-piece shade selections cleanly
    const shadesFormatted =
      selectedShades.length > 0
        ? selectedShades
            .map((shade, idx) => `   • القطعة ${idx + 1}: ${escapeHtml(shade)}`)
            .join("\n")
        : "   • غير محدد";

    // Clean Telegram message (HTML mode with escaped user inputs)
    const telegramMessage = [
      `🛍️ <b>طلب جديد — Kohlé | كوليه</b>`,
      `━━━━━━━━━━━━━━━`,
      `🆔 <b>رقم الطلب:</b> <code>${escapeHtml(orderId)}</code>`,
      `📅 <b>التاريخ:</b> ${escapeHtml(timestamp)}`,
      ``,
      `👤 <b>الاسم الكامل:</b> ${escapeHtml(fullName)}`,
      `📞 <b>الهاتف:</b> <code>${escapeHtml(phone)}</code>`,
      `🏙️ <b>المدينة:</b> ${escapeHtml(city)}`,
      `📍 <b>العنوان:</b> ${escapeHtml(address)}`,
      ``,
      `📦 <b>العرض المختار:</b> ${escapeHtml(bundleTitle)} (${bundleQty} قطع)`,
      `🎨 <b>الألوان المختارة:</b>`,
      shadesFormatted,
      ``,
      `💰 <b>الإجمالي (الدفع عند الاستلام):</b> <b>${totalPrice} ${escapeHtml(currency)}</b>`,
      `🚚 <b>التوصيل:</b> مجاني (0 ${escapeHtml(currency)})`,
      `━━━━━━━━━━━━━━━`,
    ].join("\n");

    // 1. Send to Telegram Bot
    const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

    let telegramSent = false;
    let telegramError: string | undefined;

    if (botToken && chatId) {
      try {
        const telegramRes = await fetch(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: telegramMessage,
              parse_mode: "HTML",
            }),
          }
        );

        const telegramJson = await telegramRes.json().catch(() => null);

        if (!telegramRes.ok || !telegramJson?.ok) {
          telegramError = `HTTP ${telegramRes.status}: ${
            telegramJson?.description || "Unknown Telegram API error"
          } (code: ${telegramJson?.error_code ?? "n/a"})`;
          console.error("Telegram API Error:", {
            status: telegramRes.status,
            error_code: telegramJson?.error_code,
            description: telegramJson?.description,
          });
        } else {
          telegramSent = true;
        }
      } catch (err) {
        telegramError =
          err instanceof Error ? err.message : "Telegram fetch failed";
        console.error("Telegram Fetch Exception:", telegramError);
      }
    } else {
      telegramError = "Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID";
      console.error("Telegram Env Missing:", {
        hasToken: Boolean(botToken),
        hasChatId: Boolean(chatId),
      });
    }

    // 2. Optional: Forward to Google Sheets / CRM Webhook if configured
    const webhookUrl = process.env.ORDER_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          timestamp,
          fullName,
          phone,
          city,
          address,
          bundleTitle,
          bundleQty,
          selectedShades: selectedShades.join(" | "),
          totalPrice,
          currency,
        }),
      }).catch((err) => console.error("Webhook Error:", err));
    }

    return NextResponse.json({
      success: true,
      orderId,
      telegramSent,
      ...(telegramError ? { telegramError } : {}),
      message: telegramSent
        ? "Order received and sent to Telegram."
        : "Order received, but Telegram delivery failed.",
    });
  } catch (error) {
    console.error("Order API Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process order." },
      { status: 500 }
    );
  }
}
