"use client";

import { useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Star,
  Check,
  ShieldCheck,
  Truck,
  PackageOpen,
  Sparkles,
} from "lucide-react";
import { BundleTier, ShadeOption, storeConfig } from "@/config/storeConfig";

interface HeroProductSectionProps {
  selectedBundle: BundleTier;
  onSelectBundle: (bundle: BundleTier) => void;
  selectedShades: ShadeOption["id"][];
  onChangeShade: (pieceIndex: number, shadeId: ShadeOption["id"]) => void;
  onOrderClick: () => void;
}

export function HeroProductSection({
  selectedBundle,
  onSelectBundle,
  selectedShades,
  onChangeShade,
  onOrderClick,
}: HeroProductSectionProps) {
  const gallery = storeConfig.product.gallery;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  return (
    <section id="product" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:pt-10 lg:pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky Gallery Column (Start/Right in RTL) */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
          <div
            className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-white border border-[#E8DCD6] shadow-kohle-md group"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={gallery[activeIndex].src}
              alt={gallery[activeIndex].alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {/* Counter Badge */}
            <div className="absolute top-3 start-3 bg-[#3B2A26]/80 backdrop-blur-sm text-[#FAF7F5] text-xs font-semibold px-3 py-1 rounded-full">
              {activeIndex + 1} / {gallery.length}
            </div>

            {/* Zoom Button */}
            <button
              type="button"
              aria-label="تكبير الصورة"
              onClick={() => setLightboxOpen(true)}
              className="absolute top-3 end-3 bg-white/90 hover:bg-white text-[#3B2A26] p-2 rounded-full shadow-sm transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            {/* Navigation Arrows */}
            <button
              type="button"
              aria-label="الصورة السابقة"
              onClick={handlePrev}
              className="absolute top-1/2 -translate-y-1/2 start-3 bg-white/90 hover:bg-white text-[#3B2A26] p-2 rounded-full shadow-md transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="الصورة التالية"
              onClick={handleNext}
              className="absolute top-1/2 -translate-y-1/2 end-3 bg-white/90 hover:bg-white text-[#3B2A26] p-2 rounded-full shadow-md transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Horizontal Thumbnail Strip */}
          <div className="grid grid-cols-5 gap-2.5">
            {gallery.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    isActive
                      ? "border-[#C8A464] ring-2 ring-[#C8A464]/30"
                      : "border-[#E8DCD6] opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Buy Box Column (End/Left in RTL) */}
        <div className="lg:col-span-6 space-y-5">
          {/* Star Rating Row */}
          <a
            href="#reviews"
            className="inline-flex items-center gap-2 bg-[#F3E5E0]/70 hover:bg-[#F3E5E0] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#3B2A26] transition-colors"
          >
            <span className="flex items-center gap-0.5 text-[#F4B400]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#F4B400] text-[#F4B400]" />
              ))}
            </span>
            <span>
              {storeConfig.product.rating}/5 — أكثر من {storeConfig.product.reviewCount} تقييم موثّق
            </span>
          </a>

          {/* Headline & Hook */}
          <div className="space-y-2.5">
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3B2A26] leading-snug">
              {storeConfig.product.title}
            </h1>
            <p className="text-sm sm:text-base text-[#3B2A26]/80 leading-relaxed">
              {storeConfig.product.hook}
            </p>
          </div>

          {/* 2x2 Benefit Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {storeConfig.product.benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2 bg-white border border-[#E8DCD6] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#3B2A26] shadow-kohle-sm"
              >
                <span className="w-5 h-5 rounded-full bg-[#F3E5E0] text-[#C8A464] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Dynamic Price Block */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-[#3B2A26]">
              {selectedBundle.price} {storeConfig.currency.label}
            </span>
            <span className="text-lg text-[#3B2A26]/45 line-through font-medium">
              {selectedBundle.compareAtPrice} {storeConfig.currency.label}
            </span>
            {selectedBundle.savingsLabel && (
              <span className="bg-[#1E6F5C]/10 text-[#1E6F5C] border border-[#1E6F5C]/25 text-xs font-bold px-3 py-1 rounded-full">
                {selectedBundle.savingsLabel}
              </span>
            )}
          </div>

          {/* Interactive Bundle Selector Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#3B2A26]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C8A464]" />
                اختاري العرض المناسب لكِ:
              </span>
              <span className="text-[#1E6F5C]">{storeConfig.delivery.label}</span>
            </div>

            <div className="space-y-3">
              {storeConfig.bundles.map((bundle) => {
                const isSelected = bundle.id === selectedBundle.id;

                return (
                  <div
                    key={bundle.id}
                    onClick={() => onSelectBundle(bundle)}
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectBundle(bundle);
                      }
                    }}
                    className={`relative rounded-2xl p-4 transition-all cursor-pointer border-2 ${
                      isSelected
                        ? "bg-white border-[#C8A464] shadow-kohle-md ring-1 ring-[#C8A464]/30"
                        : "bg-white/75 border-[#E8DCD6] hover:border-[#C8A464]/60"
                    }`}
                  >
                    {/* Top Badge */}
                    {bundle.badge && (
                      <span className="absolute -top-3 end-4 bg-[#C8A464] text-[#3B2A26] text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-sm">
                        {bundle.badge}
                      </span>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {/* Radio Circle */}
                        <div
                          className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? "border-[#1E6F5C] bg-[#1E6F5C]"
                              : "border-[#3B2A26]/30 bg-white"
                          }`}
                        >
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>

                        <div>
                          <div className="font-bold text-sm sm:text-base text-[#3B2A26]">
                            {bundle.title}
                          </div>
                          <div className="text-xs text-[#3B2A26]/65 mt-0.5">
                            {bundle.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="text-end shrink-0">
                        <div className="font-extrabold text-base sm:text-lg text-[#3B2A26]">
                          {bundle.price} {storeConfig.currency.label}
                        </div>
                        <div className="text-xs text-[#3B2A26]/45 line-through">
                          {bundle.compareAtPrice} {storeConfig.currency.label}
                        </div>
                      </div>
                    </div>

                    {/* Per-Piece Mix & Match Shade Selectors inside Selected Card */}
                    {isSelected && (
                      <div
                        className="mt-4 pt-3.5 border-t border-[#E8DCD6] space-y-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="text-xs font-bold text-[#3B2A26]/80">
                          اختاري اللون لكل قطعة (أسود فاحم أو بني دافئ):
                        </div>
                        <div className="space-y-2">
                          {Array.from({ length: bundle.quantity }).map((_, pieceIdx) => {
                            const currentShade = selectedShades[pieceIdx] || "black";
                            return (
                              <div
                                key={pieceIdx}
                                className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF7F5] px-3 py-2 rounded-xl border border-[#E8DCD6]"
                              >
                                <span className="text-xs font-bold text-[#3B2A26]">
                                  القطعة {pieceIdx + 1}
                                </span>
                                <div className="flex items-center gap-2">
                                  {storeConfig.shades.map((shade) => {
                                    const activeShade = currentShade === shade.id;
                                    return (
                                      <button
                                        key={shade.id}
                                        type="button"
                                        onClick={() => onChangeShade(pieceIdx, shade.id)}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                                          activeShade
                                            ? "bg-[#3B2A26] text-[#FAF7F5] border-[#3B2A26] shadow-xs"
                                            : "bg-white text-[#3B2A26] border-[#E8DCD6] hover:border-[#C8A464]"
                                        }`}
                                      >
                                        <span
                                          className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                                          style={{ backgroundColor: shade.hex }}
                                        />
                                        <span>{shade.shortName}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Primary Full-Width CTA */}
          <button
            type="button"
            onClick={onOrderClick}
            className="w-full bg-[#1E6F5C] hover:bg-[#175949] text-white font-bold text-base sm:text-lg py-4 px-6 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>
              اطلبي الآن — الدفع عند الاستلام • {selectedBundle.price}{" "}
              {storeConfig.currency.label}
            </span>
          </button>

          {/* 3-Item COD Trust Strip */}
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="flex flex-col items-center gap-1 bg-white/80 border border-[#E8DCD6] rounded-xl p-2.5">
              <ShieldCheck className="w-4 h-4 text-[#1E6F5C]" />
              <span className="text-[11px] sm:text-xs font-semibold text-[#3B2A26]">
                الدفع عند الاستلام
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white/80 border border-[#E8DCD6] rounded-xl p-2.5">
              <Truck className="w-4 h-4 text-[#1E6F5C]" />
              <span className="text-[11px] sm:text-xs font-semibold text-[#3B2A26]">
                توصيل مجاني لجميع المدن
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white/80 border border-[#E8DCD6] rounded-xl p-2.5">
              <PackageOpen className="w-4 h-4 text-[#1E6F5C]" />
              <span className="text-[11px] sm:text-xs font-semibold text-[#3B2A26]">
                تقدري تفتحي الطلبية قبل الدفع
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            aria-label="إغلاق"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 end-4 bg-white/15 hover:bg-white/25 text-white p-2.5 rounded-full cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={gallery[activeIndex].src}
            alt={gallery[activeIndex].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
}
