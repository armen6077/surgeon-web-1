import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ResultsGallery } from "@/components/gallery/ResultsGallery";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/results",
    title: t("results.title"),
    description: t("results.description"),
    siteName: t("siteName"),
  });
}

export default async function ResultsPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "results" });

  return (
    <>
      <PageHeader label={t("pageLabel")} title={t("pageTitle")} intro={t("pageIntro")} />
      <section aria-label={t("pageTitle")} className="container-page pb-24 md:pb-36">
        <ResultsGallery />
        <p className="mt-16 flex max-w-2xl items-start gap-3 text-[0.8125rem] text-stone">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.25} />
          {t("disclaimer")}
        </p>
      </section>
      <CtaBand />
    </>
  );
}
