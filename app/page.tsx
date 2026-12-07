import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard"; import Reveal from "@/components/Reveal"; import Steps from "@/components/Steps";
export default function Home() {
  return (<>
    <section className="relative overflow-hidden bg-deep text-ivory">
      <div className="hero-zoom absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_0,#0B6A4A_0,#064B35_55%,#043827_100%)]" aria-hidden />
      <div className="wrap relative py-24 md:py-36">
        <p className="mb-5 inline-block border-b-2 border-gold pb-2 text-xs font-semibold uppercase tracking-[.2em] text-gold">Bridging Markets. Growing Together.</p>
        <h1 className="max-w-3xl text-5xl leading-[1.05] md:text-7xl">Nature’s Finest. Delivered Worldwide.</h1>
        <p className="mt-6 max-w-2xl text-lg opacity-85">Green Mountains connects global markets with a diverse selection of herbs, spices, seeds, and agricultural products. We focus on building reliable trade relationships and supporting international sourcing requirements.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/products" className="btn btn-gold">Explore Our Products</Link><Link href="/contact" className="btn border border-ivory/40 hover:border-gold">Request a Quote</Link></div>
      </div></section>
    <section className="wrap py-20"><h2 className="gold-rule text-4xl">Product Categories</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{CATEGORIES.map((c, i) => (<Reveal key={c.id} delay={i * 0.07}>
        <Link href={`/products?category=${c.id}`} className="block rounded-2xl border border-deep/10 bg-white p-7 shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-gold">
          <h3 className="text-2xl">{c.label}</h3><p className="mt-2 text-sm text-deep/70">{c.blurb}</p>
          <p className="mt-4 text-sm font-semibold">{PRODUCTS.filter((p) => p.category === c.id).length} products →</p></Link></Reveal>))}</div></section>
    <section className="bg-white py-20"><div className="wrap"><h2 className="gold-rule text-4xl">Featured Products</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PRODUCTS.filter((p) => p.featured).map((p) => <ProductCard key={p.id} product={p} />)}</div></div></section>
    <section className="wrap py-20"><h2 className="gold-rule text-4xl">Why Green Mountains</h2><div className="mt-10"><Steps numbered={false} items={[
      ["Broad range", "Herbs, spices, seeds and legumes from a single trading partner."],
      ["Clear communication", "Organized inquiries, product requirements and specifications."],
      ["Export-oriented", "Packaging and documentation coordinated around each order."]]} /></div></section>
    <section className="bg-deep py-20 text-ivory"><div className="wrap"><h2 className="gold-rule text-4xl">Sourcing &amp; Export Process</h2>
      <p className="mt-6 max-w-2xl opacity-85">Six stages from your first inquiry to export coordination.</p>
      <Link href="/sourcing-export" className="btn btn-gold mt-8">See the process</Link></div></section>
    <section className="wrap py-20"><div className="grid items-center gap-10 md:grid-cols-2">
      <div><h2 className="gold-rule text-4xl">Quality Commitment</h2><p className="mt-6 text-deep/80">We confirm product identification, visual inspection, packaging requirements and documentation with you for every order.</p><Link href="/quality" className="btn btn-ghost mt-8">Our approach to quality</Link></div>
      <div><h2 className="gold-rule text-4xl">Global Trade</h2><p className="mt-6 text-deep/80">We support buyers in international markets with organized communication and export-oriented trade solutions.</p><Link href="/about" className="btn btn-ghost mt-8">About Green Mountains</Link></div></div></section>
    <section className="bg-navy py-16 text-ivory"><div className="wrap flex flex-wrap items-center justify-between gap-6">
      <div><h2 className="text-3xl md:text-4xl">Let’s Build a Trade Partnership.</h2><p className="mt-2 opacity-80">Share your product requirements and we’ll discuss your sourcing needs.</p></div>
      <Link href="/contact" className="btn btn-gold">Request a Quote</Link></div></section>
  </>);
}
