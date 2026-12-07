import type { Metadata } from "next"; import PageHero from "@/components/PageHero"; import Steps from "@/components/Steps";
export const metadata: Metadata = { title: "Quality", description: "How Green Mountains approaches product quality and documentation." };
export default function Quality() {
  return (<><PageHero title="Quality Starts with the Details." text="Specifications are agreed with each buyer per order. Certifications are listed only once verified." />
    <section className="wrap pb-20"><Steps items={[
      ["Product Identification", "Each product is confirmed against the agreed name and form."], ["Visual Inspection", "Appearance, cleanliness and consistency are reviewed."],
      ["Moisture Specifications", "Where applicable, moisture requirements are agreed and available upon request."], ["Packaging Requirements", "Packaging is matched to the product and order."],
      ["Batch Documentation", "Batch details are recorded for each order."], ["Export Documentation", "Documents are prepared as required by the destination."]]} /></section></>);
}
