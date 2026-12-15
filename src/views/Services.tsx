import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { dict, routes, type Locale } from "@/content/site";

export default function Services({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      <PageHero title={t.services.title} lead={t.services.lead} />
      <section className="bg-paper py-24">
        <div className="container-x">
          <Reveal><p className="max-w-2xl text-xl text-slate">{t.services.text}</p></Reveal>
          <ul className="mt-16 grid border-l border-t border-fog sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((s, i) => (
              <li key={s.title} className="group relative overflow-hidden border-b border-r border-fog bg-white transition-colors duration-500 hover:bg-ink">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-mist transition-transform duration-500 group-hover:scale-x-100" />
                <Reveal delay={(i % 3) * 0.08} className="flex h-full min-h-72 flex-col justify-end p-8 lg:p-10">
                  <span className="absolute right-8 top-8 text-xs text-slate group-hover:text-mist">{String(i + 1).padStart(2, "0")}</span>
                  <Image src={`/img/services-icon-${i + 1}.png`} alt="" width={64} height={64} className="size-16 object-contain object-left transition duration-500 group-hover:-translate-y-2 group-hover:invert" />
                  <h2 className="mt-8 text-2xl transition-colors duration-500 group-hover:text-white">{s.title}</h2>
                  <p className="mt-3 text-slate transition-colors duration-500 group-hover:text-white/80">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-fog py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-4xl font-light leading-tight sm:text-5xl">{t.process.titleAlt}</h2>
            <ol className="mt-10 space-y-6">
              {t.process.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-b border-ink/10 pb-6">
                  <span className="text-sm text-slate">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3 className="text-lg">{s.title}</h3><p className="mt-1 text-slate">{s.text}</p></div>
                </li>
              ))}
            </ol>
            <Link href={routes.contact[locale]} className="mt-10 inline-block rounded-full bg-ink px-7 py-3 text-sm text-white hover:bg-ink-2">{t.nav.contact} ↗</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <Image src="/img/infinite-nuestros-servicios-medio-1.webp" alt="" width={1300} height={1300} sizes="(min-width:1024px) 50vw, 100vw" className="w-full" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
