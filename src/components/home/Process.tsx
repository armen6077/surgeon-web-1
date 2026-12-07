import { useTranslations } from "next-intl";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const steps = ["s1", "s2", "s3", "s4"] as const;

export function Process() {
  const t = useTranslations("home.process");
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-line">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <Eyebrow>{t("label")}</Eyebrow>
          <h2 id="process-title" className="mt-8 text-headline">
            {t("title")}
          </h2>
        </Reveal>
        <ol className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step} delay={i * 0.1} className="bg-white pt-8 pb-10 sm:pr-8 lg:pr-10">
              <span aria-hidden className="font-serif text-5xl text-sand italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-[1.625rem] leading-tight">{t(`${step}.title`)}</h3>
              <p className="mt-4 text-stone">{t(`${step}.text`)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
