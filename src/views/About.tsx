import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { dict, type Locale } from "@/content/site";

const valueImgs = ["/img/photo-37.webp", "/img/photo-38.webp", "/img/photo-39.webp"];

export default function About({ locale }: { locale: Locale }) {
  const t = dict[locale].about;
  return (
    <>
      <PageHero title={t.title} lead={t.originsTitle} />
      <section className="bg-paper py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal><p className="text-2xl font-light leading-relaxed">{t.origins}</p></Reveal>
          <Reveal delay={0.1}><Image src="/img/infinite-cabeceras-800-x-450-px-1.webp" alt="" width={622} height={332} className="w-full" /></Reveal>
        </div>
      </section>
      <section className="bg-fog py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
          <Reveal><h2 className="text-4xl font-light">{t.purposeTitle}</h2></Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg text-ink/80">{t.purpose.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</Reveal>
        </div>
      </section>
      <section className="bg-ink py-24 text-white">
        <div className="container-x">
          <Reveal><h2 className="text-4xl font-light">{t.valuesTitle}</h2></Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {t.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="group relative aspect-[3/4] overflow-hidden">
                  <Image src={valueImgs[i]} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/40 to-transparent p-8">
                    <h3 className="text-2xl">{v.title}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100 max-md:max-h-40 max-md:opacity-100">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
