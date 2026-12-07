import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { ProcedureSlug } from "@/lib/procedures";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

type Props = {
  slug: ProcedureSlug;
  image: string;
  focus: string;
  index: number;
  headingLevel?: "h2" | "h3";
};

export function ProcedureCard({ slug, image, focus, index, headingLevel: Heading = "h3" }: Props) {
  const t = useTranslations();
  const name = t(`procedures.items.${slug}.name`);

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-mist">
        <Image
          src={`${image}&w=900&q=75`}
          alt={t("procedures.imageAlt", { name })}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale-[40%] transition-[transform,filter] duration-[1.2s] ease-editorial group-hover:scale-[1.04] group-hover:grayscale-0"
          style={{ objectPosition: focus }}
        />
        <div aria-hidden className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/5" />
        <PlaceholderBadge label={t("common.placeholderPhoto")} className="absolute bottom-4 left-4" />
      </div>

      <div className="flex flex-1 flex-col border-b border-line pt-7 pb-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="eyebrow text-sand-deep">{t(`procedures.items.${slug}.subtitle`)}</p>
          <span aria-hidden className="font-serif text-lg text-stone italic">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <Heading className="mt-4 text-title">
          <Link href={`/procedures/${slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {name}
          </Link>
        </Heading>
        <p className="mt-4 max-w-sm flex-1 text-stone">{t(`procedures.items.${slug}.short`)}</p>
        <span
          aria-hidden
          className="mt-8 inline-flex items-center gap-2 text-[0.8125rem] font-medium uppercase tracking-[0.16em]"
        >
          {t("common.learnMore")}
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.25}
          />
        </span>
      </div>
      {/* Visible focus ring for the stretched link */}
      <span aria-hidden className="pointer-events-none absolute -inset-2 hidden outline outline-1 outline-charcoal group-has-[:focus-visible]:block" />
    </article>
  );
}
