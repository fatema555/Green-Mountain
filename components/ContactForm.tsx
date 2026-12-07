"use client";
import { useState } from "react";
import { CATEGORIES } from "@/lib/products";
import { SITE, waLink } from "@/lib/site";
const F = [["name", "Full Name"], ["company", "Company Name"], ["email", "Business Email"], ["country", "Country"], ["product", "Product Name"], ["quantity", "Required Quantity"], ["packaging", "Packaging Requirements"]] as const;
export default function ContactForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [sent, setSent] = useState(false);
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = ["New inquiry – Green Mountains", ...F.map(([k, l]) => `${l}: ${d[k] || "-"}`), `Product Category: ${d.category || "-"}`, `Message: ${d.message}`].join("\n");
    window.open(waLink(text), "_blank", "noopener"); setSent(true);
  }
  if (sent) return <div role="status" className="rounded-2xl bg-white p-8 shadow-soft"><h2 className="text-2xl">Your inquiry is ready</h2>
    <p className="mt-2">WhatsApp opened with your request. You can also email us at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    <button className="btn btn-primary mt-4" onClick={() => setSent(false)}>New inquiry</button></div>;
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {F.map(([k, l]) => (<label key={k} className="grid gap-1 text-xs font-semibold uppercase tracking-wider">{l}
        <input name={k} type={k === "email" ? "email" : "text"} required={["name", "email"].includes(k)} defaultValue={k === "product" ? defaultProduct : ""} className="field text-base normal-case tracking-normal" /></label>))}
      <label className="grid gap-1 text-xs font-semibold uppercase tracking-wider">Product Category
        <select name="category" className="field text-base normal-case tracking-normal"><option value="">—</option>{CATEGORIES.map((c) => <option key={c.id}>{c.label}</option>)}</select></label>
      <label className="grid gap-1 text-xs font-semibold uppercase tracking-wider sm:col-span-2">Message
        <textarea name="message" rows={4} required className="field text-base normal-case tracking-normal" /></label>
      <button className="btn btn-primary sm:col-span-2" type="submit">Send via WhatsApp</button>
    </form>
  );
}
