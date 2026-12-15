import Image from "next/image";
import HeroParticles from "@/components/HeroParticles";
import ClientLogin from "@/components/ClientLogin";
import { dict, type Locale } from "@/content/site";

export default function ClientArea({ locale }: { locale: Locale }) {
  const t = dict[locale].clientArea;
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pb-16 pt-32 text-white">
      <HeroParticles className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
        <div className="hidden lg:block">
          <p className="eyebrow text-mist">{t.title}</p>
          <h1 className="mt-6 text-6xl font-light leading-[1.05] tracking-tight">{t.lead}</h1>
        </div>
        <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-ink-2/70 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <Image src="/img/logo_light_infinite.png" alt="Infinite Growth Agency" width={150} height={46} />
          <h2 className="mt-8 text-2xl font-light lg:hidden">{t.title}</h2>
          <h2 className="mt-8 hidden text-2xl font-light lg:block">{t.title}</h2>
          <div className="mt-8"><ClientLogin locale={locale} /></div>
          <p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/55">{t.noSignup}</p>
          <p className="mt-4 flex items-center gap-2 text-xs text-white/40">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg>
            {t.secure}
          </p>
        </div>
      </div>
    </section>
  );
}
