import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Approach } from "@/components/home/Approach";
import { ProceduresSection } from "@/components/home/ProceduresSection";
import { ResultsPreview } from "@/components/home/ResultsPreview";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Process } from "@/components/home/Process";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    ...buildMetadata({
      locale,
      path: "/",
      title: t("home.title"),
      description: t("home.description"),
      siteName: t("siteName"),
    }),
    title: { absolute: `${t("home.title")} · Dr. Sahakyan` },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Approach />
      <ProceduresSection />
      <ResultsPreview />
      <AboutPreview />
      <Process />
      <CtaBand />
    </>
  );
}
