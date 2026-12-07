"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, type Category, type Product } from "@/lib/products";
import ProductCard from "./ProductCard";
export default function ProductBrowser({ products }: { products: Product[] }) {
  const initial = useSearchParams().get("category");
  const [q, setQ] = useState(""); const [cat, setCat] = useState<Category | "all">(CATEGORIES.some((c) => c.id === initial) ? (initial as Category) : "all");
  const list = useMemo(() => products.filter((p) => (cat === "all" || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase())), [products, q, cat]);
  return (
    <div>
      <input className="field" type="search" placeholder="Search products" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[{ id: "all", label: "All" }, ...CATEGORIES].map((c) => (
          <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id as Category | "all")}
            className={`min-h-11 rounded-lg border px-4 text-sm font-medium transition ${cat === c.id ? "border-deep bg-deep text-ivory" : "border-deep/25 hover:border-gold"}`}>{c.label}</button>
        ))}
      </div>
      <p className="mt-6 text-sm text-deep/70" aria-live="polite">{list.length} {list.length === 1 ? "product" : "products"}</p>
      {list.length ? <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        : <p className="mt-10 rounded-xl bg-white p-10 text-center shadow-soft">No products match your search.</p>}
    </div>
  );
}
