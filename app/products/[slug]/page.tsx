import type { Metadata } from "next"; import Link from "next/link"; import { notFound } from "next/navigation";
import { PRODUCTS, CATEGORIES, getProduct, related } from "@/lib/products"; import { SHOW_SCIENTIFIC_NAMES, waLink } from "@/lib/site";
import ProductImage from "@/components/ProductImage"; import ProductCard from "@/components/ProductCard";
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug); return p ? { title: p.name, description: p.description } : {};
}
export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug); if (!p) notFound();
  const cat = CATEGORIES.find((c) => c.id === p.category)!;
  const rows: [string, string][] = [["Available forms", p.productForms.join(", ")], ["Applications", p.applications.join("; ")], ["Packaging", p.packagingOptions], ["Availability", p.availability], ["Specifications", p.specifications]];
  return (<div className="wrap py-12">
    <Link href="/products" className="text-sm text-deep/70">← Products</Link>
    <div className="mt-6 grid gap-12 lg:grid-cols-2">
      <div className="lg:sticky lg:top-28 lg:self-start"><ProductImage product={p} priority /></div>
      <div><p className="text-sm font-semibold text-fresh">{cat.label}</p><h1 className="mt-1 text-5xl">{p.name}</h1>
        {SHOW_SCIENTIFIC_NAMES && <p className="italic text-deep/60">{p.scientificName}</p>}
        <p className="mt-5 text-lg text-deep/80">{p.description}</p>
        <dl className="mt-8 border-t border-deep/15">{rows.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-deep/15 py-4 sm:grid-cols-[9rem_1fr]"><dt className="text-sm font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="mt-8 flex flex-wrap gap-3"><Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-primary">Request a Quote</Link>
          <a href={waLink(`Hello Green Mountains, I’d like a quote for ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">WhatsApp</a></div></div></div>
    <h2 className="gold-rule mt-20 text-3xl">Related products</h2>
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related(p).map((r) => <ProductCard key={r.id} product={r} />)}</div></div>);
}
