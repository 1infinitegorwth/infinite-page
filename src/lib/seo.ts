import type { Metadata } from "next";
import { dict, routes, SITE_URL, type Locale, type RouteKey } from "@/content/site";

export function pageMetadata(locale: Locale, key: RouteKey): Metadata {
  const m = dict[locale].meta[key];
  const url = routes[key][locale];
  return {
    title: key === "home" ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: { es: routes[key].es, en: routes[key].en, "x-default": routes[key].en },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: "Infinite Growth Agency",
      locale: locale === "es" ? "es_ES" : "en_US",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: "Infinite Growth Agency", template: "%s | Infinite Growth Agency" },
  };
}

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Infinite Growth Agency",
    legalName: "Infinite Growth Agency LLC",
    url: SITE_URL,
    logo: `${SITE_URL}/img/infinite_logo_dark.png`,
    email: "info@infinitegrowthagency.com",
    address: [
      { "@type": "PostalAddress", streetAddress: "442 5th Avenue", addressLocality: "New York", postalCode: "10018", addressCountry: "US" },
      { "@type": "PostalAddress", streetAddress: "Plaza del Libertador 8620", addressLocality: "Buenos Aires", addressCountry: "AR" },
      { "@type": "PostalAddress", streetAddress: "Avenida Diagonal 640, Alta Diagonal, 6º A", addressLocality: "Barcelona", postalCode: "08017", addressCountry: "ES" },
      { "@type": "PostalAddress", streetAddress: "Autoway Tower", addressLocality: "Seoul", postalCode: "06182", addressCountry: "KR" },
    ],
  };
}
