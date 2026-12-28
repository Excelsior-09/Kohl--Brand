import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  const hasToken = Boolean(botToken);
  const hasChatId = Boolean(chatId);

  if (!hasToken || !hasChatId) {
    console.error("Telegram Diagnostic Env Missing:", { hasToken, hasChatId });
    return NextResponse.json(
      {
        ok: false,
        hasToken,
        hasChatId,
        error:
          "Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in Vercel runtime.",
      },
      { status: 500 }
    );
  }

  try {
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "Test OK from Kohlé Vercel",
        }),
      }
    );

    const telegramResponse = await telegramRes.json().catch(() => null);

    return NextResponse.json(
      {
        ok: telegramRes.ok && Boolean(telegramResponse?.ok),
        status: telegramRes.status,
        hasToken,
        hasChatId,
        telegramResponse,
      },
      { status: telegramRes.ok ? 200 : 502 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Telegram request failed";
    console.error("Telegram Diagnostic Error:", message);
    return NextResponse.json(
      {
        ok: false,
        hasToken,
        hasChatId,
        error: message,
      },
      { status: 500 }
    );
  }
}
