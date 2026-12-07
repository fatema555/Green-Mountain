import Image from "next/image"; import Link from "next/link"; import Social from "./Social";
import { SITE, waLink } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-deep text-ivory">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div><span className="inline-flex rounded-2xl bg-ivory p-3"><Image src="/logo.webp" alt="Green Mountains" width={760} height={556} className="h-20 w-auto" /></span>
          <p className="mt-4 font-serif italic text-gold">{SITE.tagline}</p><Social className="mt-5" /></div>
        <div className="grid gap-1 text-sm"><b className="font-serif text-lg text-gold">Explore</b>
          {[["/about", "About"], ["/products", "Products"], ["/sourcing-export", "Sourcing & Export"], ["/quality", "Quality"], ["/company-profile", "Company Profile"], ["/contact", "Contact"]].map(([h, l]) => <Link key={h} href={h} className="py-1 opacity-80 hover:opacity-100">{l}</Link>)}</div>
        <div className="grid content-start gap-1 text-sm"><b className="font-serif text-lg text-gold">Contact</b>
          <a href={waLink("Hello Green Mountains, I’d like to ask about your products.")} className="py-1" dir="ltr">WhatsApp {SITE.whatsappDisplay}</a>
          <a href={`mailto:${SITE.email}`} className="py-1">{SITE.email}</a><span className="py-1">{SITE.address}</span></div>
      </div>
      <p className="border-t border-gold/35 py-5 text-center text-xs opacity-70">© {new Date().getFullYear()} Green Mountains. All rights reserved.</p>
    </footer>
  );
}
