import Image from "next/image";
import type { Product } from "@/lib/products";
/** Real photo when one exists; otherwise an honest placeholder (never a misleading stock image). */
export default function ProductImage({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-ivory to-[#EFEBDD]">
      {product.image ? (
        <Image src={product.image} alt={`${product.name} – ${product.productForms.join(", ")}`} fill priority={priority}
          sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
          <span className="font-serif text-2xl text-deep">{product.name}</span>
          <span className="text-xs uppercase tracking-[.2em] text-gold">Photo coming soon</span>
        </div>
      )}
    </div>
  );
}
