import PageHero from "@/components/PageHero";
import { CONTACT_EMAIL, dict, type Locale } from "@/content/site";
import termsEs from "@/content/terms.es.json";
import termsEn from "@/content/terms.en.json";

type Section = { h: string; p: string[] };

export function Terms({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const [head, ...rest] = (locale === "es" ? termsEs : termsEn) as Section[];
  const pairs: [string, string][] = [[head.h.replace(/:$/, ""), head.p[0]]];
  for (let i = 1; i < head.p.length; i += 2) pairs.push([head.p[i].replace(/:$/, ""), head.p[i + 1]]);
  return (
    <>
      <PageHero title={t.meta.terms.title} />
      <section className="bg-paper py-20">
        <div className="container-x max-w-3xl">
          <dl className="grid gap-x-8 gap-y-3 bg-white p-8 sm:grid-cols-[auto_1fr]">
            {pairs.map(([k, v]) => (<div key={k} className="contents"><dt className="text-slate">{k}</dt><dd>{v}</dd></div>))}
          </dl>
          {rest.map((s) => (
            <div key={s.h} className="mt-12">
              <h2 className="text-lg font-medium">{s.h}</h2>
              {s.p.map((p) => <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-ink/80">{p}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function Privacy({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      <PageHero title={t.meta.privacy.title} />
      <section className="bg-paper py-20">
        <div className="container-x max-w-3xl text-lg">
          <p>{t.legal.privacyPending} <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        </div>
      </section>
    </>
  );
}
