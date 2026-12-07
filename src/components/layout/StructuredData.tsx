import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { localizedUrl } from "@/lib/seo";
import { contactConfig, siteConfig } from "@/lib/site";
import { images } from "@/lib/images";

/**
 * Local-SEO JSON-LD. Contains only facts we know (city, specialty, URLs);
 * credentials and address details are added once the surgeon confirms them.
 */
export async function StructuredData({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "meta" });
  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: siteConfig.name,
    description: t("home.description"),
    url: localizedUrl(locale, "/"),
    image: `${images.doctorPortrait}&w=1200&q=75`,
    medicalSpecialty: "PlasticSurgery",
    availableLanguage: ["hy", "ru", "en"],
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressCountry: siteConfig.country,
    },
    areaServed: { "@type": "City", name: "Yerevan" },
    ...(contactConfig.phone ? { telephone: contactConfig.phone } : {}),
    ...(contactConfig.email ? { email: contactConfig.email } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
