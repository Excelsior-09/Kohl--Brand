"use client";

import { Star, CheckCircle2 } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

const starDistribution = [
  { stars: 5, percent: 91 },
  { stars: 4, percent: 7 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 0 },
  { stars: 1, percent: 0 },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2A26]">
          آراء زبناء كوليه في المغرب
        </h2>
        <p className="text-sm sm:text-base text-[#3B2A26]/75">
          تقييمات حقيقية من نساء جربن قلم الآيلاينر الدوار بطابعين.
        </p>
      </div>

      {/* Summary Bar */}
      <div className="bg-white rounded-2xl border border-[#E8DCD6] shadow-kohle-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 text-center md:border-e md:border-[#E8DCD6] md:pe-6 space-y-1.5">
          <div className="text-4xl font-extrabold text-[#3B2A26]">
            {storeConfig.product.rating}{" "}
            <span className="text-xl text-[#3B2A26]/50 font-semibold">/ 5</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#F4B400] text-[#F4B400]" />
            ))}
          </div>
          <p className="text-xs font-semibold text-[#3B2A26]/70">
            بناءً على أكثر من {storeConfig.product.reviewCount} تقييم موثّق
          </p>
        </div>

        <div className="md:col-span-8 space-y-2">
          {starDistribution.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs font-semibold">
              <span className="w-12 text-[#3B2A26] shrink-0">{row.stars} نجوم</span>
              <div className="flex-1 h-2.5 bg-[#FAF7F5] rounded-full overflow-hidden border border-[#E8DCD6]">
                <div
                  className="h-full bg-[#F4B400] rounded-full"
                  style={{ width: `${row.percent}%` }}
                />
              </div>
              <span className="w-10 text-end text-[#3B2A26]/70">{row.percent}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3-Column Review Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {storeConfig.reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white rounded-2xl border border-[#E8DCD6] p-5 shadow-kohle-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 bg-[#1E6F5C]/10 text-[#1E6F5C] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  شراء موثّق ✓
                </span>
              </div>

              <p className="text-sm text-[#3B2A26]/85 leading-relaxed">
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-[#E8DCD6] flex items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-bold text-[#3B2A26]">
                  {review.name} — {review.city}
                </div>
                <div className="text-[#3B2A26]/60 mt-0.5">{review.date}</div>
              </div>
              <span className="bg-[#F3E5E0] text-[#3B2A26] font-semibold px-2.5 py-1 rounded-full text-[11px]">
                {review.shade}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
