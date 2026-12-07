import type { Metadata } from "next"; import PageHero from "@/components/PageHero"; import ContactForm from "@/components/ContactForm"; import { SITE, waLink } from "@/lib/site";
export const metadata: Metadata = { title: "Contact", description: "Share your product requirements with Green Mountains." };
export default function Contact({ searchParams }: { searchParams: { product?: string } }) {
  return (<><PageHero title="Let’s Build a Trade Partnership." text="Looking for herbs, spices, seeds, or legumes? Share your product requirements with our team and let’s discuss your sourcing needs." />
    <section className="wrap grid gap-12 pb-20 lg:grid-cols-[1.5fr_1fr]"><ContactForm defaultProduct={searchParams.product ?? ""} />
      <aside className="h-fit rounded-2xl bg-white p-7 shadow-soft"><h2 className="text-2xl">Direct contact</h2>
        <p className="mt-4 text-sm"><b>WhatsApp</b><br /><span dir="ltr">{SITE.whatsappDisplay}</span></p>
        <p className="mt-3 text-sm"><b>Email</b><br /><a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        <p className="mt-3 text-sm"><b>Address</b><br />{SITE.address}</p>
        <a href={waLink("Hello Green Mountains, I’d like to ask about your products.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">Chat on WhatsApp</a></aside></section></>);
}
