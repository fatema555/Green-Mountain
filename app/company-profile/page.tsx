import type { Metadata } from "next"; import PageHero from "@/components/PageHero"; import { CATEGORIES } from "@/lib/products"; import { SITE } from "@/lib/site";
export const metadata: Metadata = { title: "Company Profile", description: "Company overview of Green Mountains, an agricultural products trading brand." };
export default function Profile() {
  const blocks: [string, React.ReactNode][] = [
    ["Introduction", "Green Mountains is an agricultural products trading brand under the tagline “Bridging Markets. Growing Together.”"],
    ["Business activities", "Import and export trading of agricultural products."],
    ["Product categories", CATEGORIES.map((c) => c.label).join(", ")],
    ["Sourcing approach", "Products are sourced per buyer requirements, with specifications and packaging agreed for each order."],
    ["Export capabilities", "Export coordination is arranged per order. Terms and timelines are confirmed with the buyer."],
    ["Contact", <>{SITE.address}<br /><a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a><br /><span dir="ltr">WhatsApp {SITE.whatsappDisplay}</span></>],
  ];
  return (<><PageHero title="Company Profile" /><section className="wrap pb-20"><dl className="border-t border-deep/15">
    {blocks.map(([k, v]) => <div key={k} className="grid gap-2 border-b border-deep/15 py-6 md:grid-cols-[14rem_1fr]"><dt className="font-serif text-xl">{k}</dt><dd className="text-deep/80">{v}</dd></div>)}</dl></section></>);
}
