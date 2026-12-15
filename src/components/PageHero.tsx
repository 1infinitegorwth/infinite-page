import Reveal from "./Reveal";

export default function PageHero({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="bg-ink pb-20 pt-40 text-white">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-mist">{title}</p>
          {lead && <h1 className="mt-6 max-w-4xl text-4xl font-light leading-tight sm:text-6xl">{lead}</h1>}
          {!lead && <h1 className="mt-6 text-4xl font-light sm:text-6xl">{title}</h1>}
        </Reveal>
      </div>
    </section>
  );
}
