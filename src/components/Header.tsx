"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dict, routes, type Locale, type RouteKey } from "@/content/site";

type NavKey = "home" | "services" | "network" | "about" | "contact" | "clients";
const navKeys: NavKey[] = ["home", "services", "network", "about"];

function counterpart(pathname: string, locale: Locale) {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  const key = (Object.keys(routes) as RouteKey[]).find((k) => routes[k][locale] === p);
  const other: Locale = locale === "es" ? "en" : "es";
  return key ? routes[key][other] : routes.home[other];
}

export default function Header({ locale }: { locale: Locale }) {
  const t = dict[locale].nav;
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (k: NavKey) => {
    const p = pathname.endsWith("/") ? pathname : pathname + "/";
    return routes[k][locale] === p;
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-ink/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="container-x flex h-20 items-center justify-between border-b border-white/10">
        <Link href={routes.home[locale]} aria-label="Infinite Growth Agency" className="shrink-0">
          <Image src="/img/logo_light_infinite.png" alt="Infinite Growth Agency" width={150} height={46} priority />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {navKeys.map((k) => (
            <Link key={k} href={routes[k][locale]} aria-current={isActive(k) ? "page" : undefined}
              className={`text-sm text-white/80 transition hover:text-white ${isActive(k) ? "text-white underline underline-offset-8" : ""}`}>
              {t[k]}
            </Link>
          ))}
          <Link href={routes.clients[locale]} className="inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg>
            {t.clients}
          </Link>
          <Link href={routes.contact[locale]} className="rounded-full bg-white/15 px-5 py-2.5 text-sm text-white transition hover:bg-white hover:text-ink">
            {t.contact} ↗
          </Link>
          <Link href={counterpart(pathname, locale)} hrefLang={locale === "es" ? "en" : "es"} className="text-xs font-medium tracking-widest text-mist hover:text-white">
            {locale === "es" ? "EN" : "ES"}
          </Link>
        </nav>

        <button type="button" className="text-white lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">{open ? t.close : t.menu}</span>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Móvil" className="container-x flex flex-col gap-1 pb-8 pt-4 lg:hidden">
          {[...navKeys, "contact" as NavKey, "clients" as NavKey].map((k) => (
            <Link key={k} href={routes[k][locale]} className="py-3 text-2xl text-white">{t[k]}</Link>
          ))}
          <Link href={counterpart(pathname, locale)} className="pt-4 text-sm tracking-widest text-mist">{locale === "es" ? "English" : "Español"}</Link>
        </nav>
      )}
    </header>
  );
}
