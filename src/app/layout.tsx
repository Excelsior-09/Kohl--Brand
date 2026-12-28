import type { Metadata } from "next";
import { Amiri, Cairo } from "next/font/google";
import "./globals.css";
import { TrackingPixels } from "@/components/TrackingPixels";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kohlé | كوليه — قلم الآيلاينر الدوار بطابعين",
  description:
    "رسمة آيلاينر مثالية ومتماثلة في ثانية واحدة. توصيل مجاني لجميع المدن المغربية والدفع عند الاستلام.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${amiri.variable}`}>
      <body className="antialiased bg-[#FAF7F5] text-[#3B2A26] selection:bg-[#F3E5E0] selection:text-[#3B2A26]">
        <TrackingPixels />
        {children}
      </body>
    </html>
  );
}
