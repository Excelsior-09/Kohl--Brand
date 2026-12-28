"use client";

import { BundleTier, storeConfig } from "@/config/storeConfig";

interface StickyMobileBarProps {
  selectedBundle: BundleTier;
  onOrderClick: () => void;
}

export function StickyMobileBar({
  selectedBundle,
  onOrderClick,
}: StickyMobileBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F5]/95 backdrop-blur-md border-t border-[#E8DCD6] px-4 py-3 shadow-[0_-4px_20px_rgba(59,42,38,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-semibold text-[#3B2A26]/70">
            الدفع عند الاستلام • توصيل مجاني
          </div>
          <div className="text-lg font-extrabold text-[#3B2A26]">
            {selectedBundle.price} {storeConfig.currency.label}
          </div>
        </div>

        <button
          type="button"
          onClick={onOrderClick}
          className="bg-[#1E6F5C] hover:bg-[#175949] text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-colors cursor-pointer shrink-0"
        >
          اطلبي الآن
        </button>
      </div>
    </div>
  );
}
