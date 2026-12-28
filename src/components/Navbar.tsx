"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { storeConfig } from "@/config/storeConfig";

interface NavbarProps {
  onOrderClick: () => void;
}

const navLinks = [
  { href: "#product", label: "المنتج" },
  { href: "#comparison", label: "كيف يعمل" },
  { href: "#videos", label: "الفيديوهات" },
  { href: "#reviews", label: "آراء الزبناء" },
  { href: "#faq", label: "الأسئلة" },
];

export function Navbar({ onOrderClick }: NavbarProps) {
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 md:h-20 bg-[#FAF7F5]/95 backdrop-blur-md border-b border-[#E8DCD6]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#product" className="flex items-center gap-2 shrink-0">
          {!logoError ? (
            <img
              src="/assets/logo/logo.png"
              alt={storeConfig.brand.name}
              onError={() => setLogoError(true)}
              className="h-10 md:h-14 lg:h-16 w-auto object-contain"
            />
          ) : (
            <span className="font-serif text-2xl font-bold tracking-wide text-[#3B2A26]">
              Kohlé <span className="text-[#C8A464]">| كوليه</span>
            </span>
          )}
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#3B2A26]/85">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#C8A464] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOrderClick}
            className="bg-[#1E6F5C] hover:bg-[#175949] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 rounded-full transition-colors shadow-sm cursor-pointer"
          >
            اطلبي الآن
          </button>

          <button
            type="button"
            aria-label="القائمة"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#3B2A26] hover:bg-[#F3E5E0] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F5] border-b border-[#E8DCD6] px-4 py-3 space-y-2 shadow-kohle-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-xl text-sm font-semibold text-[#3B2A26] hover:bg-[#F3E5E0] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
