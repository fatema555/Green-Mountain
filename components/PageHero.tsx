export default function PageHero({ title, text }: { title: string; text?: string }) {
  return (<section className="bg-gradient-to-b from-white to-ivory py-16 md:py-24"><div className="wrap">
    <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">{title}</h1>
    {text && <p className="mt-6 max-w-2xl text-lg text-deep/80">{text}</p>}</div></section>);
}
