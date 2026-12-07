import { useTranslations } from "next-intl";
import { LinkButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="container-page flex min-h-[80svh] flex-col justify-center pt-32 pb-24">
      <Eyebrow>{t("label")}</Eyebrow>
      <h1 className="mt-8 max-w-3xl text-headline">{t("title")}</h1>
      <p className="mt-6 max-w-md text-lead text-stone">{t("text")}</p>
      <div className="mt-10">
        <LinkButton href="/">{t("cta")}</LinkButton>
      </div>
    </section>
  );
}
