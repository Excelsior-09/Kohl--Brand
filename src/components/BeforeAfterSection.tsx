"use client";

import { ArrowDownLeft } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

interface BeforeAfterSectionProps {
  onOrderClick: () => void;
}

export function BeforeAfterSection({ onOrderClick }: BeforeAfterSectionProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Card 1 (Start/Right in RTL): Before & After Macro */}
        <div className="relative max-w-[380px] w-full mx-auto aspect-[4/5] rounded-2xl overflow-hidden border border-[#E8DCD6] ring-1 ring-[#C8A464]/40 shadow-kohle-md bg-white group">
          <img
            src={storeConfig.beforeAfterImages[0]}
            alt="مقارنة قبل وبعد استعمال قلم الآيلاينر الدوار كوليه"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <div className="absolute top-3 start-3 bg-[#FAF7F5]/85 backdrop-blur-md border border-[#C8A464]/60 text-[#3B2A26] text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm">
            قبل و بعد
          </div>
        </div>

        {/* Card 2 (End/Left in RTL): Portrait + Overlaid Glass Card */}
        <div className="relative max-w-[380px] w-full mx-auto aspect-[4/5] rounded-2xl overflow-hidden border border-[#E8DCD6] shadow-kohle-md bg-white group">
          <img
            src={storeConfig.beforeAfterImages[1]}
            alt="إطلالة متماثلة بقلم كوليه الدوار"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />

          <div className="absolute inset-x-3 bottom-3 bg-[#FAF7F5]/90 backdrop-blur-md border border-[#C8A464]/40 p-4 rounded-2xl shadow-lg space-y-2.5">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#3B2A26] leading-snug">
              الفرق واضح من أول ثانية
            </h2>
            <p className="text-xs font-semibold text-[#3B2A26]/80">
              طابعان متطابقان • ثبات طوال اليوم • مثالي للمبتدئات
            </p>
            <button
              type="button"
              onClick={onOrderClick}
              className="inline-flex items-center gap-1.5 bg-[#1E6F5C] hover:bg-[#175949] text-white font-bold text-xs px-4 py-2 rounded-full shadow-md transition-colors cursor-pointer"
            >
              <span>اطلبي الآن</span>
              <ArrowDownLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
