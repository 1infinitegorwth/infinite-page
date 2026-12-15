"use client";
import { useState } from "react";
import { dict, type Locale } from "@/content/site";

// Acceso al área de clientes. No hay registro ni backend: las credenciales NO se envían
// ni se guardan en ningún sitio; el formulario siempre responde que no son válidas.
export default function ClientLogin({ locale }: { locale: Locale }) {
  const t = dict[locale].clientArea;
  const [state, setState] = useState<"idle" | "checking" | "invalid">("idle");
  const [show, setShow] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("checking");
    setTimeout(() => {
      setState("invalid");
      (form.elements.namedItem("password") as HTMLInputElement).value = "";
    }, 1200 + Math.random() * 600);
  }

  const field = "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-white/35 focus:border-mist focus:bg-white/10";

  return (
    <form onSubmit={onSubmit} className="space-y-5" autoComplete="off">
      <label className="block">
        <span className="mb-2 block text-sm text-white/70">{t.user}</span>
        <input name="username" required autoComplete="off" className={field} onChange={() => state === "invalid" && setState("idle")} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-white/70">{t.password}</span>
        <span className="relative block">
          <input name="password" type={show ? "text" : "password"} required autoComplete="new-password" className={`${field} pr-12`} />
          <button type="button" onClick={() => setShow((v) => !v)} aria-label={t.password}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
              {show && <path d="M3 3l18 18" />}
            </svg>
          </button>
        </span>
      </label>
      <label className="flex items-center gap-3 text-sm text-white/70">
        <input type="checkbox" name="remember" className="size-4 accent-mist" /> {t.remember}
      </label>

      {state === "invalid" && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{t.invalid}</p>
      )}

      <button type="submit" disabled={state === "checking"}
        className="flex w-full items-center justify-center gap-3 rounded-lg bg-white py-3.5 text-sm font-medium text-ink transition hover:bg-mist disabled:opacity-70">
        {state === "checking" && <span className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />}
        {state === "checking" ? t.checking : t.submit}
      </button>
    </form>
  );
}
