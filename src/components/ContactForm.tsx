"use client";
import Link from "next/link";
import { useState } from "react";
import { CONTACT_EMAIL, dict, routes, type Locale } from "@/content/site";

// Web3Forms: la clave pública se genera en web3forms.com con el email de destino.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "6c19bc7b-70af-4de4-97b4-4b8e2bc63eb5";

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactForm({ locale, dark = false }: { locale: Locale; dark?: boolean }) {
  const t = dict[locale].contact;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ACCESS_KEY) { setStatus("error"); return; }
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: `Nuevo contacto web (${locale.toUpperCase()}) — Infinite Growth Agency`,
          from_name: "infinitegrowthagency.com",
        }),
      });
      const json = await res.json();
      if (json.success) { setStatus("ok"); e.currentTarget?.reset(); } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const field = `w-full border-0 border-b bg-transparent px-0 py-3 outline-none transition focus:ring-0 ${dark ? "border-white/30 text-white placeholder:text-white/50 focus:border-white" : "border-ink/30 placeholder:text-slate focus:border-ink"}`;

  if (status === "ok") return <p role="status" className="text-lg">{t.ok}</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" noValidate={false}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="sm:col-span-1"><span className="sr-only">{t.name}</span>
        <input name="name" required autoComplete="name" placeholder={t.name} className={field} /></label>
      <label className="sm:col-span-1"><span className="sr-only">{t.email}</span>
        <input name="email" type="email" required autoComplete="email" placeholder={t.email} className={field} /></label>
      <label className="sm:col-span-2"><span className="sr-only">{t.company}</span>
        <input name="company" autoComplete="organization" placeholder={t.company} className={field} /></label>
      <label className="sm:col-span-2"><span className="sr-only">{t.message}</span>
        <textarea name="message" required rows={4} placeholder={t.message} className={`${field} resize-none`} /></label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="privacy" required className="mt-1 size-4 accent-ink" />
        <span>{t.consentA} <Link href={routes.privacy[locale]} className="underline">{t.consentB}</Link></span>
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"}
          className={`rounded-full px-7 py-3 text-sm transition disabled:opacity-60 ${dark ? "bg-white text-ink hover:bg-mist" : "bg-ink text-white hover:bg-ink-2"}`}>
          {status === "sending" ? t.sending : `${t.send} ↗`}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-sm">
            {ACCESS_KEY ? t.error : t.notConfigured} <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
