import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { images } from "@/lib/images";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/about",
    title: t("about.title"),
    description: t("about.description"),
    siteName: t("siteName"),
  });
}

const credentialSections = [
  { key: "educationTitle", rows: 2 },
  { key: "experienceTitle", rows: 3 },
  { key: "certificationsTitle", rows: 2 },
  { key: "achievementsTitle", rows: 2 },
] as const;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <>
      <section className="container-page pt-32 pb-24 md:pt-44 md:pb-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <div className="relative">
                <div aria-hidden className="absolute inset-0 -translate-x-4 translate-y-4 border border-sand md:-translate-x-6 md:translate-y-6" />
                <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <Image
                    src={`${images.doctorPortrait}&w=1200&q=85`}
                    alt={t("about.portraitAlt")}
                    fill
                    preload
                    quality={85}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover object-[50%_20%] grayscale-[35%]"
                  />
                  <PlaceholderBadge label={t("common.placeholderPhoto")} className="absolute bottom-4 left-4" />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>{t("about.pageLabel")}</Eyebrow>
              <h1 className="mt-8 text-display">{t("about.pageTitle")}</h1>
              <p className="mt-10 font-serif text-title text-charcoal/80 italic">{t("about.quote")}</p>
            </Reveal>

            <Reveal as="section" className="mt-20 border-t border-line pt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="text-title">{t("about.bioTitle")}</h2>
                <span className="eyebrow text-sand-deep">{t("common.placeholder")}</span>
              </div>
              <div className="mt-8 space-y-6 text-lead text-stone">
                <p>{t("about.bio1")}</p>
                <p>{t("about.bio2")}</p>
              </div>
            </Reveal>

            {credentialSections.map((section) => (
              <Reveal as="section" key={section.key} className="mt-16 border-t border-line pt-12">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="text-title">{t(`about.${section.key}`)}</h2>
                  <span className="eyebrow text-sand-deep">{t("common.placeholder")}</span>
                </div>
                <ul className="mt-8 divide-y divide-dashed divide-line border-y border-dashed border-line">
                  {Array.from({ length: section.rows }, (_, i) => (
                    <li key={i} className="grid grid-cols-[5rem_1fr] gap-6 py-5 text-stone sm:grid-cols-[7rem_1fr]">
                      <span className="font-serif text-lg text-silver italic">{t("about.yearPlaceholder")}</span>
                      <span>{t("about.entryPlaceholder")}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}

            <p className="mt-16 text-[0.8125rem] text-stone">{t("common.placeholderText")}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
