import Reveal from "./Reveal";
export default function Steps({ items, numbered = true }: { items: [string, string][]; numbered?: boolean }) {
  return (<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map(([t, d], i) => (
    <Reveal key={t} delay={(i % 3) * 0.08}><div className="h-full rounded-2xl border border-deep/10 border-t-4 border-t-gold bg-white p-7 shadow-soft transition duration-500 hover:-translate-y-1.5">
      {numbered && <span className="font-serif text-sm tracking-[.2em] text-fresh">{String(i + 1).padStart(2, "0")}</span>}
      <h3 className="mt-2 text-2xl">{t}</h3><p className="mt-2 text-deep/75">{d}</p></div></Reveal>))}</div>);
}
