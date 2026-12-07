import Image from "next/image";
import { useTranslations } from "next-intl";
import { images } from "@/lib/images";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPreview() {
  const t = useTranslations();
  return (
    <section aria-labelledby="about-title" className="section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="relative lg:col-span-5">
          <div className="group relative aspect-[4/5] overflow-hidden bg-mist">
            <Image
              src={`${images.doctorPortrait}&w=1000&q=75`}
              alt={t("about.portraitAlt")}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-[50%_20%] grayscale transition-[transform,filter] duration-[1.4s] ease-editorial group-hover:scale-[1.03] group-hover:grayscale-[40%]"
            />
            <PlaceholderBadge label={t("common.placeholderPhoto")} className="absolute bottom-4 left-4" />
          </div>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Eyebrow>{t("home.about.label")}</Eyebrow>
            <h2 id="about-title" className="mt-8 text-headline">
              {t("home.about.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="mt-10 border-l border-sand pl-6 font-serif text-title text-charcoal/80 italic">
              {t("about.quote")}
            </blockquote>
            <p className="mt-10 max-w-lg text-stone">{t("home.about.text")}</p>
            <div className="mt-12">
              <ArrowLink href="/about">{t("home.about.cta")}</ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
