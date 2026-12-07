import type { Metadata } from "next"; import PageHero from "@/components/PageHero"; import Steps from "@/components/Steps";
export const metadata: Metadata = { title: "About", description: "Green Mountains is an agricultural products trading brand focused on herbs, spices, seeds, and legumes." };
export default function About() {
  return (<><PageHero title="Growing Connections. Building Global Trade." text="Green Mountains is an agricultural products trading brand focused on herbs, spices, seeds, and legumes. We aim to connect product sourcing opportunities with international buyers through organized communication, product specifications, and export-oriented trade solutions." />
    <section className="wrap grid gap-6 py-16 md:grid-cols-2">
      {[["Mission", "To connect agricultural products with global markets through reliable sourcing, professional service, and lasting business relationships."], ["Vision", "To build a trusted international trading presence in agricultural products and become a preferred partner for buyers across global markets."]].map(([t, d]) => (
        <div key={t} className="rounded-2xl bg-deep p-8 text-ivory shadow-soft"><h2 className="text-3xl text-gold">{t}</h2><p className="mt-3">{d}</p></div>))}</section>
    <section className="wrap pb-20"><h2 className="gold-rule text-4xl">Our Values</h2><div className="mt-10"><Steps numbered={false} items={[
      ["Integrity", "Honest, straightforward dealings."], ["Quality Focus", "Attention to product detail."], ["Transparency", "Clear information at every step."],
      ["Partnership", "Long-term relationships with buyers."], ["Sustainability Awareness", "Mindful handling of natural products."], ["Continuous Growth", "Improving as we grow with our partners."]]} /></div></section></>);
}
