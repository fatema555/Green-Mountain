"use client";
import Image from "next/image"; import Link from "next/link"; import { useEffect, useState } from "react";
const NAV = [["/", "Home"], ["/about", "About"], ["/products", "Products"], ["/sourcing-export", "Sourcing & Export"], ["/quality", "Quality"], ["/company-profile", "Company"], ["/contact", "Contact"]];
export default function Header() {
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(scrollY > 20); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className={`sticky top-0 z-40 border-b border-gold/30 bg-ivory/90 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-soft" : ""}`}>
      <div className={`wrap flex items-center justify-between transition-all duration-300 ${scrolled ? "h-[68px]" : "h-[84px]"}`}>
        <Link href="/" aria-label="Green Mountains – home"><Image src="/logo.webp" alt="Green Mountains Import Export" width={760} height={556} priority className={`w-auto transition-all duration-300 ${scrolled ? "h-14" : "h-[72px]"}`} /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {NAV.map(([h, l]) => <Link key={h} href={h} className="border-b-2 border-transparent py-1 transition hover:border-gold">{l}</Link>)}
          <Link href="/contact" className="btn btn-primary h-10">Request a Quote</Link>
        </nav>
        <button className="h-11 w-11 rounded-lg text-xl transition hover:bg-gold/20 lg:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && <nav aria-label="Mobile" className="wrap grid pb-4 lg:hidden">{NAV.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="border-b border-deep/10 py-3">{l}</Link>)}</nav>}
    </header>
  );
}
