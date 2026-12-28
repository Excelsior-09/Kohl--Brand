"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(storeConfig.faqs[0]?.id || null);

  return (
    <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2A26]">
          الأسئلة الشائعة
        </h2>
        <p className="text-sm sm:text-base text-[#3B2A26]/75">
          كل ما تحتاجين معرفته حول الطلب، التوصيل، وطريقة الاستعمال.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {storeConfig.faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-[#E8DCD6] shadow-kohle-sm overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full flex items-center justify-between gap-4 p-5 text-start font-bold text-sm sm:text-base text-[#3B2A26] hover:bg-[#FAF7F5]/60 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#C8A464] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm text-[#3B2A26]/80 leading-relaxed border-t border-[#E8DCD6]/60">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
