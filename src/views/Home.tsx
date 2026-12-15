import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import InfinityMark from "@/components/InfinityMark";
import ContactForm from "@/components/ContactForm";
import { dict, routes, type Locale } from "@/content/site";
import { PillarIcon } from "./icons";

const stepImgs = ["/img/descubrimiento.webp", "/img/estrategia.webp", "/img/photo-32.webp", "/img/evaluacion.webp", "/img/how-it-works.webp"];

export default function Home({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <InfinityMark className="pointer-events-none absolute -right-20 top-1/2 w-[110%] max-w-none -translate-y-1/3 text-mist sm:right-0 sm:w-[75%]" />
        <div className="container-x relative flex min-h-[92vh] flex-col justify-end pb-20 pt-40">
          <h1 className="text-5xl font-light leading-[1.05] sm:text-7xl lg:text-8xl">
            <span className="block text-mist">{t.hero.line1}</span>
            <span className="block"><span className="text-slate">{t.hero.line2a}</span> {t.hero.line2b}</span>
          </h1>
          <a href="#intro" className="mt-16 inline-flex w-fit items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white">
            <span className="grid h-12 w-7 place-items-start justify-center rounded-full border border-white/40 pt-2"><span className="h-2 w-px animate-bounce bg-white" /></span>
            {t.hero.scroll}
          </a>
        </div>
      </section>

      {/* Intro */}
      <section id="intro" className="bg-ink pb-24 text-white">
        <div className="container-x grid gap-12 border-t border-white/10 pt-20 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-light">{t.intro.title}</h2>
            <p className="mt-4 max-w-md text-white/70">{t.intro.text}</p>
            <Link href={routes.services[locale]} className="link-arrow mt-8 text-sm">{t.intro.cta} ↗</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-3xl font-light leading-snug sm:text-4xl">{t.intro.statement}</p>
            <p className="mt-8 text-2xl font-light leading-snug text-slate sm:text-3xl">{t.intro.statement2}</p>
          </Reveal>
        </div>
      </section>

      {/* Pilares */}
      <section aria-label={t.nav.services} className="bg-white">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {t.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="border-b border-r border-fog p-8 lg:p-10">
              <PillarIcon i={i} />
              <h3 className="mt-6 text-xl">{p.title}</h3>
              <p className="mt-2 text-sm text-slate">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Proceso */}
      <section className="bg-fog py-24">
        <div className="container-x">
          <Reveal><h2 className="text-4xl font-light sm:text-5xl">{t.process.title}</h2></Reveal>
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {t.process.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="group h-full overflow-hidden bg-paper">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={stepImgs[i]} alt="" fill sizes="(min-width:1024px) 20vw, (min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <span className="text-sm text-slate">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-lg">{s.title}</h3>
                    <p className="mt-2 text-sm text-slate">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Cifras */}
      <section className="bg-fog pb-24">
        <div className="container-x grid gap-10 border-t border-ink/10 pt-16 text-center sm:grid-cols-3">
          {t.stats.map((s) => (
            <div key={s.label}>
              <p className="text-6xl font-light"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-2 text-slate">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonios */}
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <Image src="/img/photo-33.webp" alt="" fill sizes="100vw" className="object-cover opacity-20 grayscale" />
        <div className="container-x relative">
          <Reveal><h2 className="text-center text-4xl font-light">{t.testimonials.title}</h2></Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {t.testimonials.items.map((q, i) => (
              <Reveal key={q.name} delay={i * 0.1}>
                <figure>
                  <blockquote className="text-lg leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm"><span className="block">{q.name}</span><span className="text-white/60">{q.role}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="bg-paper py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-4xl font-light sm:text-5xl">{t.contact.title}</h2>
            <p className="mt-4 max-w-md text-slate">{t.footer.claim}</p>
          </Reveal>
          <Reveal delay={0.1}><ContactForm locale={locale} /></Reveal>
        </div>
      </section>
    </>
  );
}
