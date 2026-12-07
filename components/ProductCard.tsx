import Link from "next/link";
import type { Product } from "@/lib/products";
import { SHOW_SCIENTIFIC_NAMES } from "@/lib/site";
import ProductImage from "./ProductImage";
export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block rounded-2xl p-2 transition duration-500 hover:-translate-y-1.5 hover:shadow-soft">
      <ProductImage product={product} />
      <div className="px-2 pb-2 pt-4">
        <h3 className="text-xl">{product.name}</h3>
        {SHOW_SCIENTIFIC_NAMES && <p className="text-sm italic text-deep/60">{product.scientificName}</p>}
        <p className="mt-1 text-sm text-deep/70">{product.productForms.join(" · ")}</p>
        <span className="mt-3 inline-block border-b-2 border-gold text-sm font-semibold">Inquire →</span>
      </div>
    </Link>
  );
}
