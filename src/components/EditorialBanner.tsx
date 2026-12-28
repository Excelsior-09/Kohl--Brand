"use client";

import { useState } from "react";
import { storeConfig } from "@/config/storeConfig";

export function EditorialBanner() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#3B2A26] to-[#251916] text-[#FAF7F5] px-6 py-10 sm:px-12 sm:py-14 text-center shadow-kohle-md">
        {/* Subtle Champagne-Gold Glow Orbs */}
        <div className="pointer-events-none absolute -top-16 -start-16 w-56 h-56 rounded-full bg-[#C8A464]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -end-16 w-56 h-56 rounded-full bg-[#C8A464]/15 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-4 flex flex-col items-center">
          {!logoError ? (
            <img
              src="/assets/logo/logo-light.png"
              alt={storeConfig.brand.name}
              onError={() => setLogoError(true)}
              className="h-16 sm:h-20 md:h-24 w-auto object-contain mx-auto mb-5 brightness-0 invert opacity-95"
            />
          ) : (
            <span className="font-serif text-3xl font-bold text-[#FAF7F5]">
              Kohlé | كوليه
            </span>
          )}

          <p className="text-[#C8A464] text-xs sm:text-sm font-bold tracking-wide">
            {storeConfig.brand.tagline}
          </p>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[#FAF7F5]">
            دعي نظرتكِ تتحدث في ثانية واحدة.
          </h2>
        </div>
      </div>
    </section>
  );
}
