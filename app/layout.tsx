import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header"; import Footer from "@/components/Footer";
import { SITE, waLink } from "@/lib/site";
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
export const metadata: Metadata = {
  title: { default: "Green Mountains | Herbs, Spices, Seeds & Legumes", template: "%s | Green Mountains" },
  description: "Green Mountains is an agricultural products trading brand for herbs, spices, seeds and legumes. Bridging Markets. Growing Together.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-deep focus:px-4 focus:py-3 focus:text-ivory">Skip to content</a>
        <Header /><main id="main">{children}</main><Footer />
        <a href={waLink("Hello Green Mountains, I’d like to ask about your products.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-soft transition hover:scale-105">✆</a>
      </body>
    </html>
  );
}
