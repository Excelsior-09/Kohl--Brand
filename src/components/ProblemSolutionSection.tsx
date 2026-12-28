"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

export function ProblemSolutionSection() {
  const [mobileTab, setMobileTab] = useState<"problem" | "solution">("solution");

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      {/* Compact Header */}
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-1.5">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2A26]">
          وداعاً لمعاناة الآيلاينر العادي
        </h2>
        <p className="text-sm text-[#3B2A26]/75">
          لماذا تستبدل النساء قلم الكحل التقليدي بقلم كوليه الدوّار؟
        </p>
      </div>

      {/* Mobile Tab Toggle */}
      <div className="flex md:hidden items-center justify-center gap-2 mb-5 bg-white p-1.5 rounded-full border border-[#E8DCD6] max-w-sm mx-auto shadow-kohle-sm">
        <button
          type="button"
          onClick={() => setMobileTab("problem")}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer ${
            mobileTab === "problem"
              ? "bg-[#3B2A26] text-[#FAF7F5] shadow-xs"
              : "text-[#3B2A26]/70 hover:text-[#3B2A26]"
          }`}
        >
          الطريقة التقليدية ❌
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("solution")}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer ${
            mobileTab === "solution"
              ? "bg-[#1E6F5C] text-white shadow-xs"
              : "text-[#3B2A26]/70 hover:text-[#3B2A26]"
          }`}
        >
          الحل مع كوليه ✅
        </button>
      </div>

      {/* Side-by-Side Compact 4:5 Showcase */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-stretch">
        {/* Card 1 — المشكلة (Problem) */}
        <div
          className={`${
            mobileTab === "problem" ? "flex" : "hidden md:flex"
          } max-w-[380px] w-full mx-auto flex-col justify-between space-y-3 bg-white rounded-2xl border border-[#E8DCD6] p-3 shadow-kohle-sm`}
        >
          <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#F3E5E0]/30">
            <img
              src={storeConfig.problemSolutionImages.problem}
              alt="معاناة رسم الآيلاينر بالقلم التقليدي"
              className="w-full h-full object-cover object-top grayscale-[15%] hover:grayscale-0 transition-all duration-300"
            />
            <span className="absolute top-3 start-3 bg-[#FAF7F5]/95 backdrop-blur-xs text-[#3B2A26] border border-[#E8DCD6] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
              الآيلاينر العادي ❌
            </span>
          </div>

          <div className="bg-[#FAF7F5] border border-[#E8DCD6] rounded-xl py-2.5 px-3 text-center text-xs font-semibold text-[#3B2A26]/80">
            خط غير متماثل • تلطخ سريع • ضياع الوقت
          </div>
        </div>

        {/* Center Divider (Desktop Only): Glowing Circular Arrow Badge (←) */}
        <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-gradient-to-br from-[#C8A464] to-[#1E6F5C] text-white items-center justify-center shadow-[0_0_24px_rgba(200,164,100,0.6)] ring-4 ring-[#FAF7F5]">
          <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
        </div>

        {/* Card 2 — الحل (Solution) */}
        <div
          className={`${
            mobileTab === "solution" ? "flex" : "hidden md:flex"
          } max-w-[380px] w-full mx-auto flex-col justify-between space-y-3 bg-white rounded-2xl border-2 border-[#1E6F5C] p-3 shadow-kohle-md`}
        >
          <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#F3E5E0]/30">
            <img
              src={storeConfig.problemSolutionImages.solution}
              alt="رسمة متماثلة ومثالية بقلم كوليه الدوار"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute top-3 start-3 bg-[#1E6F5C] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              الحل مع كوليه ✅
            </span>
          </div>

          <div className="bg-[#1E6F5C]/10 border border-[#1E6F5C]/25 rounded-xl py-2.5 px-3 text-center text-xs font-bold text-[#1E6F5C]">
            تماثل مثالي • تصميم دوّار 90° • جفاف فوري
          </div>
        </div>
      </div>
    </section>
  );
}
