"use client";

import { useState } from "react";
import { BundleTier, ShadeOption, storeConfig } from "@/config/storeConfig";
import { trackEvent } from "@/lib/tracking";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { HeroProductSection } from "@/components/HeroProductSection";
import { EditorialBanner } from "@/components/EditorialBanner";
import { VideoDemoSection } from "@/components/VideoDemoSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { CodCheckoutForm } from "@/components/CodCheckoutForm";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const defaultBundle =
  storeConfig.bundles.find((b) => b.isDefault) || storeConfig.bundles[1];

export default function StorefrontPage() {
  const [selectedBundle, setSelectedBundle] = useState<BundleTier>(defaultBundle);
  const [selectedShades, setSelectedShades] = useState<ShadeOption["id"][]>([
    "black",
    "black",
    "brown",
    "black",
    "brown",
  ]);

  const handleChangeShade = (pieceIndex: number, shadeId: ShadeOption["id"]) => {
    setSelectedShades((prev) => {
      const next = [...prev];
      next[pieceIndex] = shadeId;
      return next;
    });
  };

  const scrollToCheckout = () => {
    trackEvent("InitiateCheckout", {
      value: selectedBundle.price,
      currency: "MAD",
      content_name: selectedBundle.title,
      num_items: selectedBundle.quantity,
    });
    const el = document.getElementById("checkout");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F5] text-[#3B2A26]">
      <AnnouncementBar />
      <Navbar onOrderClick={scrollToCheckout} />

      <main className="flex-1">
        <HeroProductSection
          selectedBundle={selectedBundle}
          onSelectBundle={setSelectedBundle}
          selectedShades={selectedShades}
          onChangeShade={handleChangeShade}
          onOrderClick={scrollToCheckout}
        />

        <EditorialBanner />

        <VideoDemoSection />

        <BeforeAfterSection onOrderClick={scrollToCheckout} />

        <ComparisonSection />

        <ProblemSolutionSection />

        <CodCheckoutForm
          selectedBundle={selectedBundle}
          selectedShades={selectedShades}
        />

        <ReviewsSection />

        <FaqAccordion />
      </main>

      <Footer />

      <StickyMobileBar
        selectedBundle={selectedBundle}
        onOrderClick={scrollToCheckout}
      />

      <FloatingWhatsApp />
    </div>
  );
}
