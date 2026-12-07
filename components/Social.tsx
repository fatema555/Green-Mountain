import { SITE, SOCIAL, waLink } from "@/lib/site";
const P: Record<string, string> = {
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
  youtube: "M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1 8.1 1 12 1 12s0 3.9.5 5.6a2.8 2.8 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2C23 15.9 23 12 23 12s0-3.9-.5-5.6zM10 15l5-3-5-3z",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  tiktok: "M16 3c.3 2.5 1.8 4 4 4.2v3.3c-1.5 0-2.9-.5-4-1.300V15a6 6 0 1 1-6-6v3.400a2.600 2.600 0 1 0 2.600 2.600V3z",
  x: "M4 4l16 16M20 4 4 20",
  whatsapp: "M3 21l1.65-4.9A9 9 0 1 1 8.1 19.4L3 21z",
  email: "M3 5h18v14H3zM3 7l9 6 9-6",
};
export default function Social({ className = "" }: { className?: string }) {
  const items: [string, string][] = [["whatsapp", waLink("Hello Green Mountains, I’d like to ask about your products.")], ["email", `mailto:${SITE.email}`],
    ...Object.entries(SOCIAL).filter(([, u]) => u).map(([k, u]) => [k, u] as [string, string])];
  return (<ul className={`flex flex-wrap gap-2.5 ${className}`}>{items.map(([k, href]) => (<li key={k}>
    <a href={href} aria-label={k} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
      className="flex h-11 w-11 items-center justify-center rounded-lg bg-ivory/15 text-ivory transition duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-deep">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={P[k]} /></svg></a></li>))}</ul>);
}
