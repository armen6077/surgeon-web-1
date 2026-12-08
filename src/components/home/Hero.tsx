"use client";

import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { images } from "@/lib/images";
import { bookingHref } from "@/lib/navigation-items";
import { easeEditorial } from "@/lib/motion";
import { LinkButton } from "@/components/ui/Button";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

const rise = {
  hidden: { y: "110%" },
  visible: { y: "0%" },
};

const fade = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const t = useTranslations();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="lg:grid lg:min-h-svh lg:grid-cols-12">
        {/* Copy */}
        <motion.div
          className="container-page relative z-10 flex flex-col justify-center pt-36 pb-16 md:pt-44 lg:col-span-7 lg:mx-0 lg:max-w-none lg:pt-40 lg:pb-28 lg:pl-[max(2.5rem,calc((100vw-88rem)/2+4rem))] xl:pr-16"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12, delayChildren: 0.3 }}
        >
          <motion.p
            variants={fade}
            transition={{ duration: 0.9, ease: easeEditorial }}
            className="eyebrow flex items-center gap-4 text-sand-deep"
          >
            <span aria-hidden className="h-px w-10 bg-current" />
            {t("hero.label")}
          </motion.p>

          <h1 id="hero-title" className="mt-10 text-display">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" variants={rise} transition={{ duration: 1.2, ease: easeEditorial }}>
                {t("hero.titleLine1")}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block italic text-charcoal/90 lg:pl-[12%]"
                variants={rise}
                transition={{ duration: 1.2, ease: easeEditorial }}
              >
                {t("hero.titleLine2")}
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fade}
            transition={{ duration: 0.9, ease: easeEditorial }}
            className="mt-10 max-w-xl text-lead text-stone"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            variants={fade}
            transition={{ duration: 0.9, ease: easeEditorial }}
            className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <LinkButton href={bookingHref}>{t("hero.primaryCta")}</LinkButton>
            <LinkButton href="/procedures" variant="outline">
              {t("hero.secondaryCta")}
            </LinkButton>
          </motion.div>

          <motion.dl
            variants={fade}
            transition={{ duration: 0.9, ease: easeEditorial }}
            className="mt-16 grid max-w-xl grid-cols-1 gap-6 border-t border-line pt-6 text-[0.8125rem] sm:grid-cols-2 lg:mt-20"
          >
            <div>
              <dt className="sr-only">{t("contacts.addressTitle")}</dt>
              <dd className="text-charcoal">{t("hero.location")}</dd>
            </div>
            <div>
              <dt className="sr-only">{t("nav.language")}</dt>
              <dd className="text-stone">{t("hero.languagesNote")}</dd>
            </div>
          </motion.dl>
        </motion.div>

        {/* Portrait */}
        <div className="relative lg:col-span-5">
          <div aria-hidden className="absolute inset-0 hidden bg-mist lg:block" />
          <div className="container-page relative pb-20 lg:flex lg:h-full lg:items-center lg:justify-center lg:px-12 lg:pt-32 lg:pb-16 xl:px-16">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-[31rem] xl:max-w-[31rem]">
              {/* Offset hairline frame — same box as the photo, shifted up-right */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 translate-x-4 -translate-y-4 border border-sand md:translate-x-6 md:-translate-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 1.1, ease: easeEditorial }}
              />
              <motion.div
                className="relative aspect-[4/5] overflow-hidden bg-mist"
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 1.4, delay: 0.2, ease: easeEditorial }}
              >
                <motion.div
                  className="absolute inset-[-8%_0]"
                  style={{ y: imageY }}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 2, delay: 0.2, ease: easeEditorial }}
                >
                  <Image
                    src={`${images.doctorPortrait}&w=1400&q=85`}
                    alt={t("hero.portraitAlt")}
                    fill
                    preload
                    fetchPriority="high"
                    quality={85}
                    sizes="(min-width: 1280px) 26rem, (min-width: 640px) 24rem, 100vw"
                    className="object-cover object-[50%_25%] grayscale-[35%]"
                  />
                </motion.div>
                <PlaceholderBadge label={t("common.placeholderPhoto")} className="absolute bottom-4 left-4" />
              </motion.div>

            </div>
          </div>
        </div>
      </div>

      <motion.a
        href="#approach"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-[0.625rem] font-medium uppercase tracking-[0.3em] text-stone transition-colors hover:text-charcoal lg:left-[max(4rem,calc((100vw-88rem)/2+4rem))] lg:flex lg:translate-x-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <ArrowDown aria-hidden className="size-3.5 animate-bounce motion-reduce:animate-none" strokeWidth={1.25} />
        {t("hero.scroll")}
      </motion.a>
    </section>
  );
}
