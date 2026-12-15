import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL, dict, offices, routes, type Locale } from "@/content/site";

export default function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_2fr]">
        <div className="space-y-6">
          <Image src="/img/logo_light_infinite.png" alt="Infinite Growth Agency" width={170} height={52} />
          <p className="max-w-sm text-lg text-white/80">{t.footer.claim}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link-arrow text-mist">{CONTACT_EMAIL} ↗</a>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {offices.map((o) => (
            <div key={o.region.en}>
              <p className="eyebrow text-mist">{o.region[locale]}</p>
              <p className="mt-2 text-white/80">{o.address[locale]}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Infinite Growth Agency. {t.footer.rights}</p>
        <div className="flex gap-6">
          <Link href={routes.terms[locale]} className="hover:text-white">{t.footer.terms}</Link>
          <Link href={routes.privacy[locale]} className="hover:text-white">{t.footer.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
