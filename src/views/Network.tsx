import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { dict, network, type Locale } from "@/content/site";

export default function Network({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      <PageHero title={t.networkPage.title} lead={t.networkPage.lead} />
      <section className="bg-paper py-24">
        <div className="container-x">
          <Reveal><p className="max-w-2xl text-xl text-slate">{t.networkPage.text}</p></Reveal>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {network.map((n, i) => (
              <li key={n.name}>
                <Reveal delay={(i % 3) * 0.08} className="group flex h-full flex-col items-center bg-white p-10 text-center transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink/10">
                  <Image src={n.logo} alt={n.name} width={160} height={160} className="h-32 w-32 object-contain grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                  <h2 className="mt-6 text-xl">{n.name}</h2>
                  <p className="mt-2 text-slate">{n.role[locale]}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
