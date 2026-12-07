import { useTranslations } from "next-intl";
import { resultCases } from "@/lib/results";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfterSlider } from "@/components/gallery/BeforeAfterSlider";

export function ResultsPreview() {
  const t = useTranslations();
  const featured = resultCases[0];
  const name = t(`procedures.items.${featured.procedure}.name`);

  return (
    <section aria-labelledby="results-title" className="section-y bg-charcoal text-white">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="light">{t("home.results.label")}</Eyebrow>
          <h2 id="results-title" className="mt-8 text-headline">
            {t("home.results.title")}
          </h2>
          <p className="mt-8 max-w-md text-white/70">{t("home.results.text")}</p>
          <p className="mt-6 max-w-md text-[0.8125rem] text-white/50">{t("results.disclaimer")}</p>
          <div className="mt-12">
            <ArrowLink href="/results" tone="light">
              {t("home.results.cta")}
            </ArrowLink>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <BeforeAfterSlider
            before={featured.before}
            after={featured.after}
            beforeAlt={t("results.beforeAlt", { name })}
            afterAlt={t("results.afterAlt", { name })}
            label={t("results.sliderLabel", { name })}
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <p className="mt-5 flex items-center justify-between text-[0.8125rem] text-white/60">
            <span>{t("results.caseLabel", { id: featured.id })} · {name}</span>
            <span aria-hidden>{t("results.sliderHint")}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
