import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactOptions } from "@/components/booking/ContactOptions";
import { ConsultationForm } from "@/components/booking/ConsultationForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/contacts",
    title: t("contacts.title"),
    description: t("contacts.description"),
    siteName: t("siteName"),
  });
}

export default async function ContactsPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contacts" });

  return (
    <>
      <PageHeader label={t("pageLabel")} title={t("pageTitle")} intro={t("pageIntro")} />

      <section id="booking" aria-labelledby="form-title" className="container-page scroll-mt-28 pb-24 md:pb-36">
        <div className="grid gap-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>{t("formIntro")}</Eyebrow>
            <h2 id="form-title" className="mt-6 mb-12 text-headline">
              {t("formTitle")}
            </h2>
            <ConsultationForm />
          </Reveal>

          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <h2 className="mb-8 text-title">{t("optionsTitle")}</h2>
              <ContactOptions />
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="mt-14 space-y-8 border-t border-line pt-10">
                <div>
                  <dt className="eyebrow text-sand-deep">{t("addressTitle")}</dt>
                  <dd className="mt-3 text-stone">{t("address")}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-sand-deep">{t("hoursTitle")}</dt>
                  <dd className="mt-3 text-stone">{t("hours")}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
