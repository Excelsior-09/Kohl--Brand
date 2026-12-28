"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, ShieldCheck, Truck } from "lucide-react";
import { BundleTier, ShadeOption, storeConfig } from "@/config/storeConfig";
import { trackEvent } from "@/lib/tracking";

interface CodCheckoutFormProps {
  selectedBundle: BundleTier;
  selectedShades: ShadeOption["id"][];
}

const MOROCCAN_PHONE_REGEX = /^(\+?212|0)[5-7]\d{8}$/;

export function CodCheckoutForm({
  selectedBundle,
  selectedShades,
}: CodCheckoutFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const activeShades = selectedShades
    .slice(0, selectedBundle.quantity)
    .map((id) => {
      const found = storeConfig.shades.find((s) => s.id === id);
      return found ? found.shortName : "أسود فاحم";
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanedPhone = phone.replace(/[\s-]/g, "");
    if (!fullName.trim()) {
      setError("المرجو إدخال الاسم الكامل.");
      return;
    }
    if (!MOROCCAN_PHONE_REGEX.test(cleanedPhone)) {
      setError("المرجو إدخال رقم هاتف مغربي صحيح (مثال: 0612345678).");
      return;
    }
    if (!city) {
      setError("المرجو اختيار المدينة.");
      return;
    }
    if (!address.trim()) {
      setError("المرجو إدخال العنوان الكامل للتوصيل.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: cleanedPhone,
          city,
          address: address.trim(),
          bundleTitle: selectedBundle.title,
          bundleQty: selectedBundle.quantity,
          selectedShades: activeShades,
          totalPrice: selectedBundle.price,
          currency: "MAD",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "تعذر إرسال الطلب، المرجو المحاولة مجدداً.");
        setSubmitting(false);
        return;
      }

      if (typeof window !== "undefined") {
        sessionStorage.setItem(
          "kohle_last_order",
          JSON.stringify({
            orderId: data.orderId,
            fullName: fullName.trim(),
            phone: cleanedPhone,
            city,
            address: address.trim(),
            bundleTitle: selectedBundle.title,
            quantity: selectedBundle.quantity,
            shades: activeShades,
            totalPrice: selectedBundle.price,
          })
        );
      }

      trackEvent("Purchase", {
        value: selectedBundle.price,
        currency: "MAD",
        content_name: selectedBundle.title,
        num_items: selectedBundle.quantity,
      });

      router.push("/merci");
    } catch {
      setError("حدث خطأ في الاتصال، المرجو المحاولة مرة أخرى.");
      setSubmitting(false);
    }
  };

  return (
    <section id="checkout" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mx-auto bg-white border-2 border-[#C8A464]/50 rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DCD6] pb-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3B2A26]">
            أكملي طلبكِ الآن — الدفع عند الاستلام
          </h2>
          <span className="inline-flex items-center gap-1.5 bg-[#1E6F5C]/10 text-[#1E6F5C] text-xs font-bold px-3 py-1 rounded-full">
            <Truck className="w-3.5 h-3.5" />
            توصيل مجاني
          </span>
        </div>

        {/* Live Dynamic Order Summary Box */}
        <div className="bg-[#FAF7F5] border border-[#E8DCD6] rounded-xl p-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between font-bold text-[#3B2A26]">
            <span>العرض المختار:</span>
            <span>{selectedBundle.title}</span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-[#3B2A26]/75">الألوان المختارة:</span>
            <div className="flex flex-wrap gap-1.5">
              {activeShades.map((shadeName, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 bg-white border border-[#E8DCD6] px-2.5 py-1 rounded-full text-xs font-semibold text-[#3B2A26]"
                >
                  القطعة {idx + 1}: {shadeName}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#E8DCD6] text-xs sm:text-sm">
            <span className="text-[#3B2A26]/75">التوصيل:</span>
            <span className="font-bold text-[#1E6F5C]">مجاني (0 درهم)</span>
          </div>

          <div className="flex items-center justify-between font-extrabold text-base sm:text-lg text-[#3B2A26]">
            <span>المجموع للدفع عند الاستلام:</span>
            <span className="text-[#1E6F5C]">
              {selectedBundle.price} {storeConfig.currency.label}
            </span>
          </div>
        </div>

        {/* Strictly 4 Required COD Fields */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="cod-fullName"
              className="block text-sm font-bold text-[#3B2A26] mb-1.5"
            >
              الاسم الكامل <span className="text-red-600">*</span>
            </label>
            <input
              id="cod-fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="مثال: سلمى العلمي"
              className="w-full rounded-xl border border-[#E8DCD6] bg-[#FAF7F5]/60 px-4 py-3 text-sm text-[#3B2A26] placeholder:text-[#3B2A26]/40 focus:outline-none focus:border-[#C8A464] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="cod-phone"
              className="block text-sm font-bold text-[#3B2A26] mb-1.5"
            >
              رقم الهاتف <span className="text-red-600">*</span>
            </label>
            <input
              id="cod-phone"
              type="tel"
              dir="ltr"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="06XXXXXXXX"
              className="w-full rounded-xl border border-[#E8DCD6] bg-[#FAF7F5]/60 px-4 py-3 text-sm text-end text-[#3B2A26] placeholder:text-[#3B2A26]/40 focus:outline-none focus:border-[#C8A464] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="cod-city"
              className="block text-sm font-bold text-[#3B2A26] mb-1.5"
            >
              المدينة <span className="text-red-600">*</span>
            </label>
            <select
              id="cod-city"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-[#E8DCD6] bg-[#FAF7F5]/60 px-4 py-3 text-sm text-[#3B2A26] focus:outline-none focus:border-[#C8A464] focus:bg-white transition-colors"
            >
              <option value="">اختر مدينتكِ...</option>
              {storeConfig.moroccanCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="cod-address"
              className="block text-sm font-bold text-[#3B2A26] mb-1.5"
            >
              العنوان الكامل <span className="text-red-600">*</span>
            </label>
            <input
              id="cod-address"
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="الحي، الشارع، رقم العمارة أو الشقة"
              className="w-full rounded-xl border border-[#E8DCD6] bg-[#FAF7F5]/60 px-4 py-3 text-sm text-[#3B2A26] placeholder:text-[#3B2A26]/40 focus:outline-none focus:border-[#C8A464] focus:bg-white transition-colors"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#1E6F5C] hover:bg-[#175949] disabled:opacity-70 text-white py-4 px-6 rounded-xl font-bold text-base shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>جاري تأكيد طلبكِ...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>تأكيد الطلب الآن — الدفع عند الاستلام</span>
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-[#3B2A26]/65 pt-1">
            <ShieldCheck className="w-4 h-4 text-[#1E6F5C]" />
            <span>لن تدفعي أي مبلغ الآن — الدفع نقداً عند استلام الطلبية</span>
          </p>
        </form>
      </div>
    </section>
  );
}
