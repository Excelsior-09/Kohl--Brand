"use client";

import { MessageCircle } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

export function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${storeConfig.brand.whatsappNumber}?text=${encodeURIComponent(
    storeConfig.brand.whatsappPrefill
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-20 md:bottom-6 start-4 z-40 w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg hover:scale-105 transition-all flex items-center justify-center"
    >
      <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
    </a>
  );
}
