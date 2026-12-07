import { useTranslations } from "next-intl";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Approach() {
  const t = useTranslations("home.approach");
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-y border-t border-line">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <Eyebrow>{t("label")}</Eyebrow>
        </Reveal>
        <div className="lg:col-span-8 lg:col-start-5">
          <Reveal>
            <h2 id="approach-title" className="text-headline">
              {t("statement")}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-xl text-lead text-stone">{t("text")}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
