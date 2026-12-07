import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { consultationPrice, procedures } from "@/lib/procedures";
import { bookingHref } from "@/lib/navigation-items";
import { Link } from "@/i18n/navigation";
import { LinkButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/prices",
    title: t("prices.title"),
    description: t("prices.description"),
    siteName: t("siteName"),
  });
}

export default async function PricesPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const format = await getFormatter({ locale });

  const priceLabel = (value: number | null) =>
    value === null ? t("prices.toBeConfirmed") : t("prices.fromValue", { price: format.number(value) });

  const rows = [
    ...procedures.map((p) => ({
      key: p.slug,
      name: t(`procedures.items.${p.slug}.name`),
      note: t(`procedures.items.${p.slug}.subtitle`),
      href: `/procedures/${p.slug}` as const,
      price: p.priceFrom,
    })),
    {
      key: "consultation",
      name: t("prices.consultation"),
      note: t("prices.consultationNote"),
      href: null,
      price: consultationPrice,
    },
  ];

  return (
    <>
      <PageHeader label={t("prices.pageLabel")} title={t("prices.pageTitle")} intro={t("prices.pageIntro")} />

      <section aria-label={t("prices.pageTitle")} className="container-page pb-24 md:pb-36">
        <Reveal>
          <p role="note" className="flex items-start gap-3 border border-sand bg-mist px-5 py-4 text-[0.9375rem] text-charcoal md:px-6">
            <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-sand-deep" strokeWidth={1.25} />
            {t("prices.notice")}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <table className="mt-14 w-full border-collapse text-left">
            <caption className="sr-only">{t("prices.pageTitle")}</caption>
            <thead>
              <tr className="border-b border-charcoal text-stone">
                <th scope="col" className="eyebrow pb-4 font-medium">{t("prices.procedure")}</th>
                <th scope="col" className="eyebrow pb-4 text-right font-medium">{t("prices.from")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.key} className="group border-b border-line">
                  <th scope="row" className="py-7 pr-6 align-top font-normal md:py-9">
                    <span className="flex items-baseline gap-5 md:gap-8">
                      <span aria-hidden className="hidden font-serif text-lg text-sand-deep italic sm:inline">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        {row.href ? (
                          <Link href={row.href} className="font-serif text-[1.75rem] leading-tight transition-colors hover:text-sand-deep md:text-[2.25rem]">
                            {row.name}
                          </Link>
                        ) : (
                          <span className="font-serif text-[1.75rem] leading-tight md:text-[2.25rem]">{row.name}</span>
                        )}
                        <span className="mt-1 block text-[0.875rem] text-stone">{row.note}</span>
                      </span>
                    </span>
                  </th>
                  <td className="py-7 text-right align-top md:py-9">
                    <span className={`inline-block pt-2 sm:whitespace-nowrap ${row.price === null ? "text-stone italic" : "text-lg"}`}>
                      {priceLabel(row.price)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal className="mt-14 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-[0.8125rem] text-stone">{t("prices.footnote")}</p>
          <LinkButton href={bookingHref}>{t("prices.cta")}</LinkButton>
        </Reveal>
      </section>
    </>
  );
}
