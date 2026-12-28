"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Truck, PhoneCall, ArrowRight, MessageCircle } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";
import { trackEvent } from "@/lib/tracking";

interface SavedOrder {
  orderId: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  bundleTitle: string;
  quantity: number;
  shades: string[];
  totalPrice: number;
}

export default function ThankYouPage() {
  const [order, setOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("kohle_last_order");
      if (raw) {
        const parsed = JSON.parse(raw) as SavedOrder;
        setOrder(parsed);
        trackEvent("Purchase", {
          value: parsed.totalPrice,
          currency: "MAD",
          content_name: parsed.bundleTitle,
          num_items: parsed.quantity,
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const whatsappUrl = `https://wa.me/${storeConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    order
      ? `سلام، أكدت الطلب رقم ${order.orderId} (${order.bundleTitle})`
      : storeConfig.brand.whatsappPrefill
  )}`;

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#3B2A26] flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full bg-white border-2 border-[#C8A464]/50 rounded-2xl shadow-kohle-md p-6 sm:p-10 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#1E6F5C]/15 text-[#1E6F5C] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="inline-block bg-[#F3E5E0] text-[#3B2A26] text-xs font-bold px-3.5 py-1 rounded-full">
            تم تسجيل طلبكِ بنجاح
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2A26]">
            شكراً لكِ {order?.fullName ? order.fullName : "على ثقتكِ"}!
          </h1>
          <p className="text-sm text-[#3B2A26]/75 leading-relaxed">
            فريقنا سيتصل بكِ قريباً لتأكيد الطلبية وإرسالها في أسرع وقت.
          </p>
        </div>

        {order && (
          <div className="bg-[#FAF7F5] border border-[#E8DCD6] rounded-xl p-4 sm:p-5 text-start space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-[#E8DCD6] pb-2">
              <span className="text-[#3B2A26]/70">رقم الطلب:</span>
              <span className="font-bold text-[#3B2A26]">{order.orderId}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#3B2A26]/70">المدينة:</span>
              <span className="font-bold text-[#3B2A26]">{order.city}</span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[#3B2A26]/70">العرض المختار:</span>
              <span className="font-bold text-[#3B2A26] text-end">
                {order.bundleTitle}
              </span>
            </div>

            {order.shades && order.shades.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#3B2A26]/70">
                  الألوان المختارة:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {order.shades.map((s, idx) => (
                    <span
                      key={idx}
                      className="bg-white border border-[#E8DCD6] px-2.5 py-0.5 rounded-full text-xs font-semibold"
                    >
                      القطعة {idx + 1}: {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#E8DCD6] font-extrabold text-base">
              <span>المبلغ للدفع عند الاستلام:</span>
              <span className="text-[#1E6F5C]">
                {order.totalPrice} {storeConfig.currency.label}
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
          <div className="flex items-center justify-center gap-2 bg-[#F3E5E0]/50 border border-[#E8DCD6] rounded-xl p-3">
            <Truck className="w-4 h-4 text-[#1E6F5C]" />
            <span>مدة التوصيل: {storeConfig.delivery.window}</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-[#F3E5E0]/50 border border-[#E8DCD6] rounded-xl p-3">
            <PhoneCall className="w-4 h-4 text-[#1E6F5C]" />
            <span>الدفع نقداً عند الاستلام</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>تتبع الطلب عبر واتساب</span>
          </a>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#3B2A26] hover:bg-[#251916] text-[#FAF7F5] font-bold text-sm px-6 py-3 rounded-full transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى المتجر</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
