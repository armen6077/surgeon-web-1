import { useTranslations } from "next-intl";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ProcedureGrid } from "@/components/procedures/ProcedureGrid";

export function ProceduresSection() {
  const t = useTranslations();
  return (
    <section aria-labelledby="procedures-title" className="section-y bg-mist">
      <div className="container-page">
        <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <Eyebrow>{t("home.procedures.label")}</Eyebrow>
            <h2 id="procedures-title" className="mt-8 text-headline">
              {t("home.procedures.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start gap-8 lg:col-span-4 lg:col-start-9">
            <p className="text-stone">{t("home.procedures.text")}</p>
            <ArrowLink href="/procedures">{t("common.viewAll")}</ArrowLink>
          </Reveal>
        </div>
        <ProcedureGrid />
      </div>
    </section>
  );
}
