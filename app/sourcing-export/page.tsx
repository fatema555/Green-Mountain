import type { Metadata } from "next"; import PageHero from "@/components/PageHero"; import Steps from "@/components/Steps";
export const metadata: Metadata = { title: "Sourcing & Export", description: "How Green Mountains handles an order from inquiry to export coordination." };
export default function Sourcing() {
  return (<><PageHero title="From Sourcing to Global Delivery." text="A clear, staged approach to every order. Timelines and shipping terms are confirmed individually per inquiry." />
    <section className="wrap pb-20"><Steps items={[
      ["Product Inquiry", "Tell us which products you are looking for."], ["Product Requirements", "Share forms, quantities, packaging and any specifications."],
      ["Sourcing", "We identify supply options that match your requirements."], ["Quality Review", "Product identification and visual inspection before commitment."],
      ["Packaging", "Packaging prepared according to the agreed order requirements."], ["Export Coordination", "Documentation and logistics arranged with you for the destination."]]} /></section></>);
}
