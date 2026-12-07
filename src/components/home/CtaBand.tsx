import { useTranslations } from "next-intl";
import { bookingHref } from "@/lib/navigation-items";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  title?: string;
  text?: string;
};

export function CtaBand({ title, text }: Props) {
  const t = useTranslations("home.cta");
  return (
    <section aria-labelledby="cta-title" className="bg-mist">
      <div className="container-page py-24 md:py-32">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="cta-title" className="text-display">
              {title ?? t("title")}
            </h2>
            <p className="mt-8 max-w-lg text-lead text-stone">{text ?? t("text")}</p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <LinkButton href={bookingHref}>{t("button")}</LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
