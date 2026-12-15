import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";

export default function PageHero({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-44 text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(175,193,197,0.14),transparent_65%)]" />
      <div className="container-x relative">
        <Reveal><p className="eyebrow text-mist">{title}</p></Reveal>
        <SplitReveal as="h1" text={lead ?? title} className="mt-6 block max-w-5xl text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" />
      </div>
    </section>
  );
}
