import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProcedureGrid } from "@/components/procedures/ProcedureGrid";
import { Process } from "@/components/home/Process";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/procedures",
    title: t("procedures.title"),
    description: t("procedures.description"),
    siteName: t("siteName"),
  });
}

export default async function ProceduresPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "procedures" });

  return (
    <>
      <PageHeader label={t("pageLabel")} title={t("pageTitle")} intro={t("pageIntro")} />
      <section aria-label={t("pageTitle")} className="container-page pb-24 md:pb-36">
        <ProcedureGrid headingLevel="h2" />
      </section>
      <Process />
      <CtaBand />
    </>
  );
}
