import type { MetadataRoute } from "next";
import { routes, SITE_URL } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(routes).filter(([k]) => k !== "clients").map(([, r]) => r).flatMap((r) =>
    (["es", "en"] as const).map((l) => ({
      url: SITE_URL + r[l],
      alternates: { languages: { es: SITE_URL + r.es, en: SITE_URL + r.en } },
    })),
  );
}
