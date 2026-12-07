import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { getProcedure, isProcedureSlug, procedureSlugs } from "@/lib/procedures";
import { bookingHref } from "@/lib/navigation-items";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { LinkButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/ui/Reveal";
import { ProcedureGrid } from "@/components/procedures/ProcedureGrid";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return procedureSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isProcedureSlug(slug)) return {};
  const t = await getTranslations({ locale });
  return buildMetadata({
    locale,
    path: `/procedures/${slug}`,
    title: `${t(`procedures.items.${slug}.name`)} — ${t("hero.location")}`,
    description: t(`procedures.items.${slug}.intro`),
    siteName: t("meta.siteName"),
  });
}

const questions = ["q1", "q2", "q3", "q4"] as const;

export default async function ProcedurePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isProcedureSlug(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const procedure = getProcedure(slug);
  const name = t(`procedures.items.${slug}.name`);

  return (
    <>
      <article>
        <header className="container-page pt-32 md:pt-44">
          <Reveal>
            <ArrowLink href="/procedures" className="mb-12 md:mb-16">
              {t("common.backToProcedures")}
            </ArrowLink>
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Eyebrow>{t(`procedures.items.${slug}.subtitle`)}</Eyebrow>
              <h1 className="mt-8 text-display">{name}</h1>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lead text-stone">{t(`procedures.items.${slug}.short`)}</p>
              <LinkButton href={bookingHref} className="mt-8">
                {t("nav.consultation")}
              </LinkButton>
            </Reveal>
          </div>
        </header>

        <Reveal className="container-page mt-16 md:mt-24">
          <div className="relative aspect-[4/5] overflow-hidden bg-mist sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src={`${procedure.image}&w=2000&q=75`}
              alt={t("procedures.imageAlt", { name })}
              fill
              preload
              sizes="(min-width: 1408px) 1280px, 100vw"
              className="object-cover grayscale-[30%]"
              style={{ objectPosition: procedure.focus }}
            />
            <PlaceholderBadge label={t("common.placeholderPhoto")} className="absolute bottom-4 left-4" />
          </div>
        </Reveal>

        <div className="container-page section-y grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label={name} className="lg:sticky lg:top-32">
              <ol className="space-y-3 border-l border-line pl-5 text-[0.875rem] text-stone">
                <li><a href="#overview" className="hover:text-charcoal">{t("procedures.detail.overview")}</a></li>
                <li><a href="#consultation" className="hover:text-charcoal">{t("procedures.detail.consultationTitle")}</a></li>
                <li><a href="#details" className="hover:text-charcoal">{t("procedures.detail.detailsTitle")}</a></li>
                <li><a href="#questions" className="hover:text-charcoal">{t("procedures.detail.questionsTitle")}</a></li>
              </ol>
            </nav>
          </aside>

          <div className="space-y-20 lg:col-span-8 lg:col-start-5">
            <Reveal as="section">
              <h2 id="overview" className="text-title">{t("procedures.detail.overview")}</h2>
              <p className="mt-6 font-serif text-[1.625rem] leading-snug text-charcoal/85 md:text-[2rem]">
                {t(`procedures.items.${slug}.intro`)}
              </p>
            </Reveal>

            <Reveal as="section" className="border-t border-line pt-12">
              <h2 id="consultation" className="text-title">{t("procedures.detail.consultationTitle")}</h2>
              <p className="mt-6 max-w-2xl text-lead text-stone">{t("procedures.detail.consultationText")}</p>
            </Reveal>

            <Reveal as="section" className="border-t border-line pt-12">
              <h2 id="details" className="text-title">{t("procedures.detail.detailsTitle")}</h2>
              <div className="mt-6 border border-dashed border-sand bg-mist/60 p-6 md:p-8">
                <p className="eyebrow text-sand-deep">{t("common.placeholder")}</p>
                <p className="mt-3 max-w-2xl text-stone">{t("procedures.detail.detailsText")}</p>
              </div>
            </Reveal>

            <Reveal as="section" className="border-t border-line pt-12">
              <h2 id="questions" className="text-title">{t("procedures.detail.questionsTitle")}</h2>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {questions.map((q, i) => (
                  <li key={q} className="flex gap-6 py-5">
                    <span aria-hidden className="font-serif text-lg text-sand-deep italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg">{t(`procedures.detail.${q}`)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[0.8125rem] text-stone">{t("procedures.detail.disclaimer")}</p>
            </Reveal>

            <Reveal as="section" className="bg-charcoal p-8 text-white md:p-12">
              <h2 className="text-headline">{t("procedures.detail.ctaTitle", { name })}</h2>
              <p className="mt-6 max-w-md text-white/70">{t("procedures.detail.ctaText")}</p>
              <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
                <LinkButton href={bookingHref} variant="light">
                  {t("nav.consultation")}
                </LinkButton>
                <ArrowLink href="/results" tone="light">
                  {t("procedures.detail.resultsLink")}
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      <section aria-labelledby="others-title" className="section-y bg-mist">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{t("procedures.pageLabel")}</Eyebrow>
            <h2 id="others-title" className="mt-8 mb-16 text-headline">
              {t("procedures.detail.others")}
            </h2>
          </Reveal>
          <ProcedureGrid exclude={slug} />
        </div>
      </section>
    </>
  );
}
