import Image from "next/image";
import Link from "next/link";
import { dict, routes, type Locale } from "@/content/site";

const icons = ["/img/services-icon-6.png", "/img/services-icon-5.png", "/img/services-icon-7.png", "/img/services-icon-2.png"];

export default function Pillars({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <section aria-label={t.nav.services} className="bg-white">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
        {t.pillars.map((p, i) => (
          <li key={p.title} className="border-b border-r border-fog">
            <Link href={routes.services[locale]}
              className="group relative flex h-full min-h-80 flex-col justify-end overflow-hidden p-8 transition-colors duration-500 hover:bg-ink focus-visible:bg-ink lg:p-10">
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-mist transition-transform duration-500 group-hover:scale-x-100" />
              <span className="absolute right-8 top-8 text-xs text-slate transition-colors group-hover:text-mist">0{i + 1}</span>
              <Image src={icons[i]} alt="" width={64} height={64}
                className="size-16 object-contain object-left transition duration-500 group-hover:-translate-y-2 group-hover:invert" />
              <h3 className="mt-8 text-2xl transition-colors duration-500 group-hover:text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate transition-colors duration-500 group-hover:text-white/80">{p.text}</p>
              <span className="mt-6 inline-flex translate-y-2 items-center gap-2 text-sm text-mist opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {t.intro.cta} ↗
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
