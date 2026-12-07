"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { bookingHref, isActivePath, navItems } from "@/lib/navigation-items";
import { easeEditorial } from "@/lib/motion";
import { LinkButton } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: easeEditorial }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "border-b border-line bg-white/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div
        className={`container-page flex items-center justify-between gap-6 transition-[height] duration-500 ease-editorial ${
          scrolled ? "h-[4.5rem]" : "h-20 md:h-24"
        }`}
      >
        <Link href="/" aria-label={t("home")} className="shrink-0">
          <Wordmark tagline={t("tagline")} />
        </Link>

        <nav aria-label={t("mainNav")} className="hidden xl:block">
          <ul className="flex items-center gap-9">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-[0.8125rem] tracking-[0.04em] transition-colors duration-300 ${
                      active ? "text-charcoal" : "text-stone hover:text-charcoal"
                    }`}
                  >
                    {t(item.key)}
                    {active ? (
                      <motion.span
                        layoutId="nav-underline"
                        aria-hidden
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-charcoal"
                        transition={{ duration: 0.5, ease: easeEditorial }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <LanguageSwitcher className="hidden md:flex" />
          <LinkButton href={bookingHref} className="min-h-11 px-5 max-lg:hidden">
            {t("consultationShort")}
          </LinkButton>
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}
