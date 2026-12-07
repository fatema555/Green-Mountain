import type { Metadata } from "next"; import { Suspense } from "react";
import PageHero from "@/components/PageHero"; import ProductBrowser from "@/components/ProductBrowser"; import { PRODUCTS } from "@/lib/products";
export const metadata: Metadata = { title: "Products", description: "Herbs, spices, seeds and legumes available upon inquiry." };
export default function Products() {
  return (<><PageHero title="Our Products" text="Browse herbs, spices, seeds and legumes. Open a product to request a quote." />
    <section className="wrap pb-20"><Suspense><ProductBrowser products={PRODUCTS} /></Suspense></section></>);
}
