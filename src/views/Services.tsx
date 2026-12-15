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
              <li key={s.title} className="border-b border-r border-fog bg-white">
                <Reveal delay={(i % 3) * 0.08} className="h-full p-8">
                  <Image src={`/img/services-icon-${i + 1}.png`} alt="" width={56} height={56} className="h-14 w-auto" />
                  <h2 className="mt-6 text-xl">{s.title}</h2>
                  <p className="mt-2 text-slate">{s.text}</p>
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
