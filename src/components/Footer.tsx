"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  const whatsappUrl = `https://wa.me/${storeConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    storeConfig.brand.whatsappPrefill
  )}`;

  return (
    <footer className="bg-[#3B2A26] text-[#FAF7F5] pt-12 pb-24 md:pb-12 border-t border-[#C8A464]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-[#FAF7F5]/15">
          {/* Column 1: Logo & Slogan */}
          <div className="space-y-3">
            {!logoError ? (
              <img
                src="/assets/logo/logo-light.png"
                alt={storeConfig.brand.name}
                onError={() => setLogoError(true)}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            ) : (
              <span className="font-serif text-2xl font-bold text-[#FAF7F5]">
                Kohlé | كوليه
              </span>
            )}
            <p className="text-sm text-[#C8A464] font-semibold">
              {storeConfig.brand.tagline}
            </p>
            <p className="text-xs text-[#FAF7F5]/70 leading-relaxed max-w-xs">
              علامة مغربية متخصصة في مستحضرات العيون العملية بلمسة فاخرة، مع توصيل
              مجاني والدفع عند الاستلام لجميع المدن.
            </p>
          </div>

          {/* Column 2: Customer Care */}
          <div className="space-y-3">
            <h3 className="font-bold text-base text-[#C8A464]">خدمة الزبناء</h3>
            <p className="text-xs text-[#FAF7F5]/80">{storeConfig.brand.supportHours}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>تواصلي معنا عبر واتساب</span>
            </a>
          </div>

          {/* Column 3: Policies */}
          <div className="space-y-3">
            <h3 className="font-bold text-base text-[#C8A464]">معلومات مهمة</h3>
            <ul className="space-y-2 text-xs text-[#FAF7F5]/80">
              <li>
                <a href="#faq" className="hover:text-[#C8A464] transition-colors">
                  سياسة التوصيل
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C8A464] transition-colors">
                  الاستبدال والاسترجاع
                </a>
              </li>
              <li>
                <a href="#checkout" className="hover:text-[#C8A464] transition-colors">
                  الخصوصية والدفع عند الاستلام
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-[#FAF7F5]/60">
          © {new Date().getFullYear()} {storeConfig.brand.name}. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
