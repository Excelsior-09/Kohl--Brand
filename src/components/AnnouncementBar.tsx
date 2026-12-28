"use client";

export function AnnouncementBar() {
  return (
    <div className="w-full bg-[#3B2A26] text-[#FAF7F5] py-2.5 px-4 text-center text-xs sm:text-sm font-medium border-b border-[#C8A464]/20">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <span>✨ التوصيل مجاني لجميع المدن المغربية • الدفع عند الاستلام</span>
        <span className="inline-flex items-center gap-1.5 bg-[#1E6F5C] text-white text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full animate-pulse">
          عرض محدود
        </span>
      </div>
    </div>
  );
}
