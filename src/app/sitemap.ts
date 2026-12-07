import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { procedureSlugs } from "@/lib/procedures";
import { localizedUrl } from "@/lib/seo";

const paths = ["/", "/about", "/procedures", ...procedureSlugs.map((s) => `/procedures/${s}`), "/results", "/prices", "/contacts"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
      },
    })),
  );
}
