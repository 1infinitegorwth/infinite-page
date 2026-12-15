import Link from "next/link";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import HeroParticles from "@/components/HeroParticles";
import Pillars from "@/components/Pillars";
import ProcessScroll from "@/components/ProcessScroll";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";
import SplitReveal from "@/components/SplitReveal";
import ScrollText from "@/components/ScrollText";
import Magnetic from "@/components/Magnetic";
import BigMarquee from "@/components/BigMarquee";
import HeroFade from "@/components/HeroFade";
import { dict, routes, type Locale } from "@/content/site";

export default function Home({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(175,193,197,0.10),transparent_60%)]" />
        <HeroParticles className="pointer-events-none absolute -right-[20%] top-1/2 h-[80vh] w-[120%] -translate-y-1/3 sm:right-0 sm:w-[78%]" />
        <HeroFade className="container-x relative flex min-h-[100svh] flex-col justify-end pb-20 pt-40">
          <Reveal><p className="eyebrow text-mist">Infinite Growth Agency</p></Reveal>
          <h1 className="mt-6 text-5xl font-light leading-[1.02] tracking-tight sm:text-7xl lg:text-[7.5rem]" aria-label={`${t.hero.line1} ${t.hero.line2a} ${t.hero.line2b}`}>
            <SplitReveal text={t.hero.line1} className="block text-mist" delay={0.15} />
            <span className="block">
              <SplitReveal text={t.hero.line2a} className="text-slate" delay={0.45} />{" "}
              <SplitReveal text={t.hero.line2b} delay={0.6} />
            </span>
          </h1>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
            <a href="#intro" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white">
              <span className="grid h-12 w-7 place-items-start justify-center rounded-full border border-white/40 pt-2"><span className="h-2 w-px animate-bounce bg-white" /></span>
              {t.hero.scroll}
            </a>
            <Magnetic>
              <Link href={routes.contact[locale]} className="group relative inline-flex overflow-hidden rounded-full bg-white px-8 py-4 text-sm text-ink">
                <span className="absolute inset-0 translate-y-full rounded-full bg-mist transition-transform duration-500 group-hover:translate-y-0" />
                <span className="relative">{t.nav.contact} ↗</span>
              </Link>
            </Magnetic>
          </div>
        </HeroFade>
      </section>

      {/* Intro */}
      <section id="intro" className="bg-ink pb-28 text-white">
        <div className="container-x grid gap-12 border-t border-white/10 pt-20 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="text-2xl font-light">{t.intro.title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/70">{t.intro.text}</p>
            <Link href={routes.services[locale]} className="link-arrow mt-8 text-sm">{t.intro.cta} ↗</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <ScrollText text={t.intro.statement} className="text-3xl font-light leading-snug sm:text-5xl" />
            <p className="mt-8 text-2xl font-light leading-snug text-slate sm:text-4xl">{t.intro.statement2}</p>
          </Reveal>
        </div>
      </section>

      <Pillars locale={locale} />

      <BigMarquee items={t.pillars.map((p) => p.title)} />

      <ProcessScroll title={t.process.title} steps={t.process.steps} />

      {/* Galería + cifras */}
      <section className="bg-fog pb-24 pt-8">
        <Gallery />
        <div className="container-x mt-20 grid divide-ink/15 text-center sm:grid-cols-3 sm:divide-x">
          {t.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="py-6">
              <p className="text-7xl font-light tracking-tight sm:text-8xl"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials title={t.testimonials.title} items={t.testimonials.items}
        labels={locale === "es" ? { prev: "Anterior", next: "Siguiente" } : { prev: "Previous", next: "Next" }} />

      {/* Contacto con mapa */}
      <section className="relative overflow-hidden bg-fog py-24 lg:py-32">
        <div className="absolute inset-0 bg-[url('/img/world-map.webp')] bg-cover bg-left opacity-90" />
        <div className="container-x relative grid gap-12 lg:grid-cols-2">
          <div className="hidden lg:block" />
          <Reveal className="bg-paper/80 p-8 shadow-2xl shadow-ink/10 backdrop-blur-md sm:p-12">
            <SplitReveal as="h2" text={t.contact.title} className="text-4xl font-light sm:text-5xl" />
            <p className="mb-10 mt-4 max-w-md text-slate">{t.footer.claim}</p>
            <ContactForm locale={locale} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
