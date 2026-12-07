"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { procedureSlugs, type ProcedureSlug } from "@/lib/procedures";
import { resultCases } from "@/lib/results";
import { easeEditorial } from "@/lib/motion";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

type Filter = "all" | ProcedureSlug;
const filters: Filter[] = ["all", ...procedureSlugs];

export function ResultsGallery() {
  const t = useTranslations();
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? resultCases : resultCases.filter((c) => c.procedure === active);

  return (
    <div>
      <div
        role="group"
        aria-label={t("results.filterLabel")}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0"
      >
        <LayoutGroup id="results-filter">
          {filters.map((f) => {
            const selected = f === active;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(f)}
                className={`relative min-h-11 shrink-0 border px-5 text-[0.8125rem] tracking-[0.06em] transition-colors duration-300 ${
                  selected ? "border-charcoal text-white" : "border-line text-stone hover:border-charcoal/40 hover:text-charcoal"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="filter-bg"
                    aria-hidden
                    className="absolute inset-0 bg-charcoal"
                    transition={{ duration: 0.5, ease: easeEditorial }}
                  />
                ) : null}
                <span className="relative">
                  {f === "all" ? t("results.all") : t(`procedures.items.${f}.name`)}
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      {visible.length === 0 ? (
        <p className="mt-16 text-stone">{t("results.empty")}</p>
      ) : (
        <motion.ul layout className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-16 lg:gap-x-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((c) => {
              const name = t(`procedures.items.${c.procedure}.name`);
              return (
                <motion.li
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: easeEditorial }}
                >
                  <figure>
                    <BeforeAfterSlider
                      before={c.before}
                      after={c.after}
                      beforeAlt={t("results.beforeAlt", { name })}
                      afterAlt={t("results.afterAlt", { name })}
                      label={t("results.sliderLabel", { name })}
                      sizes="(min-width: 768px) 45vw, 100vw"
                    />
                    <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-5">
                      <span className="font-serif text-2xl">{name}</span>
                      <span className="eyebrow text-stone">{t("results.caseLabel", { id: c.id })}</span>
                    </figcaption>
                  </figure>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
