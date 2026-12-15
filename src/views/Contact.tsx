import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { CONTACT_EMAIL, dict, offices, type Locale } from "@/content/site";

export default function Contact({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      <PageHero title={t.contact.title} lead={t.footer.claim} />
      <section className="bg-paper py-24">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <Reveal><ContactForm locale={locale} /></Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl font-light">{t.contact.officesTitle}</h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2">
              {offices.map((o) => (
                <li key={o.region.en}>
                  <p className="eyebrow text-slate">{o.region[locale]}</p>
                  <p className="mt-2">{o.address[locale]}</p>
                </li>
              ))}
            </ul>
            <a href={`mailto:${CONTACT_EMAIL}`} className="link-arrow mt-10 text-lg">{CONTACT_EMAIL} ↗</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
