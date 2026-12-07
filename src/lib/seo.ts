import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { images } from "./images";
import { siteConfig } from "./site";

const ogLocale: Record<Locale, string> = {
  hy: "hy_AM",
  ru: "ru_RU",
  en: "en_US",
};

type BuildMetadataInput = {
  locale: Locale;
  /** Path without locale, starting with "/" ("/" for home). */
  path: string;
  title: string;
  description: string;
  siteName: string;
};

export function localizedUrl(locale: Locale, path: string) {
  const suffix = path === "/" ? "" : path;
  return `${siteConfig.url}/${locale}${suffix}`;
}

export function buildMetadata({ locale, path, title, description, siteName }: BuildMetadataInput): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, localizedUrl(l, path)]),
  );
  languages["x-default"] = localizedUrl(routing.defaultLocale, path);

  return {
    title,
    description,
    alternates: {
      canonical: localizedUrl(locale, path),
      languages,
    },
    openGraph: {
      type: "website",
      title,
      description,
      siteName,
      url: localizedUrl(locale, path),
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: `${images.doctorPortrait}&w=1200&h=630&q=75`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
