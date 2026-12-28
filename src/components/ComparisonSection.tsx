"use client";

import { Check, Minus } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

export function ComparisonSection() {
  return (
    <section id="comparison" className="bg-[#F3E5E0]/55 border-y border-[#E8DCD6] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Intro Block */}
          <div className="lg:col-span-5 space-y-3 text-center lg:text-start">
            <span className="inline-block bg-[#C8A464]/20 text-[#3B2A26] border border-[#C8A464]/40 text-xs font-bold px-3.5 py-1 rounded-full">
              فرق كوليه
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3B2A26] leading-snug">
              لماذا تختارين قلم كوليه الدوّار؟
            </h2>
            <p className="text-sm sm:text-base text-[#3B2A26]/75 leading-relaxed">
              وداعاً لإعادة الرسم كل صباح وضياع الوقت أمام المرآة. تقنية الطابعين مع
              المقبض الدوّار تمنحكِ نتيجة احترافية من اللمسة الأولى.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#E8DCD6] shadow-kohle-md overflow-hidden">
              <div className="grid grid-cols-12 bg-[#3B2A26] text-[#FAF7F5] text-xs sm:text-sm font-bold">
                <div className="col-span-6 p-4 text-start">الميزة</div>
                <div className="col-span-3 p-4 text-center bg-[#C8A464]/20 text-[#C8A464]">
                  كوليه
                </div>
                <div className="col-span-3 p-4 text-center text-[#FAF7F5]/75">
                  الآيلاينر العادي
                </div>
              </div>

              <div className="divide-y divide-[#E8DCD6]">
                {storeConfig.comparison.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-12 items-center text-xs sm:text-sm"
                  >
                    <div className="col-span-6 p-4 font-semibold text-[#3B2A26]">
                      {row.feature}
                    </div>
                    <div className="col-span-3 p-4 flex justify-center bg-[#FAF7F5]/60">
                      <span className="w-7 h-7 rounded-full bg-[#1E6F5C]/15 text-[#1E6F5C] flex items-center justify-center">
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </span>
                    </div>
                    <div className="col-span-3 p-4 flex justify-center">
                      <span className="w-7 h-7 rounded-full bg-[#3B2A26]/5 text-[#3B2A26]/40 flex items-center justify-center">
                        <Minus className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
