"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

type Props = {
  tone?: "dark" | "light";
  className?: string;
};

export function LanguageSwitcher({ tone = "dark", className = "" }: Props) {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next, scroll: false });
    });
  }

  const idle = tone === "dark" ? "text-stone hover:text-charcoal" : "text-white/60 hover:text-white";
  const active = tone === "dark" ? "text-charcoal" : "text-white";

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      aria-busy={isPending}
      className={`flex items-center text-[0.75rem] font-medium tracking-[0.14em] ${className}`}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 ? (
            <span aria-hidden className={tone === "dark" ? "text-line" : "text-white/25"}>
              /
            </span>
          ) : null}
          <button
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-current={l === locale ? "true" : undefined}
            aria-label={t(`languages.${l}`)}
            className={`relative px-2 py-2 uppercase transition-colors duration-300 ${l === locale ? active : idle}`}
          >
            {l}
            {l === locale ? (
              <span aria-hidden className="absolute inset-x-2 bottom-1 h-px bg-sand" />
            ) : null}
          </button>
        </span>
      ))}
    </div>
  );
}
