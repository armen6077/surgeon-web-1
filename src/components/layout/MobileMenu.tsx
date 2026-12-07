"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { bookingHref, isActivePath, navItems } from "@/lib/navigation-items";
import { easeEditorial } from "@/lib/motion";
import { LinkButton } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Wordmark } from "./Wordmark";

const allItems = [{ key: "home", href: "/" } as const, ...navItems];

const noopSubscribe = () => () => {};
/** True only on the client after hydration, without a setState-in-effect. */
function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function MobileMenu() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const mounted = useIsClient();

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t("openMenu")}
        className="group -mr-2 flex size-11 flex-col items-center justify-center gap-[7px] xl:hidden"
      >
        <span aria-hidden className="block h-px w-6 bg-charcoal transition-transform duration-500 ease-editorial group-hover:translate-x-1" />
        <span aria-hidden className="block h-px w-6 bg-charcoal transition-transform duration-500 ease-editorial group-hover:-translate-x-1" />
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={titleId}
                  className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white xl:hidden"
                  initial={{ clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  exit={{ clipPath: "inset(0 0 100% 0)" }}
                  transition={{ duration: 0.7, ease: easeEditorial }}
                >
                  <h2 id={titleId} className="sr-only">
                    {t("mainNav")}
                  </h2>
                  <div className="container-page flex h-20 shrink-0 items-center justify-between md:h-24">
                    <Link href="/" onClick={() => setOpen(false)} aria-label={t("home")}>
                      <Wordmark tagline={t("tagline")} />
                    </Link>
                    <button
                      type="button"
                      onClick={close}
                      aria-label={t("closeMenu")}
                      className="-mr-2 flex size-11 items-center justify-center"
                    >
                      <X aria-hidden className="size-6" strokeWidth={1} />
                    </button>
                  </div>

                  <nav aria-label={t("mainNav")} className="container-page flex-1 pt-8 pb-10">
                    <ul className="border-t border-line">
                      {allItems.map((item, i) => {
                        const active = item.href === "/" ? pathname === "/" : isActivePath(pathname, item.href);
                        return (
                          <motion.li
                            key={item.key}
                            className="border-b border-line"
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: easeEditorial, delay: 0.2 + i * 0.05 }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              aria-current={active ? "page" : undefined}
                              className="flex items-baseline justify-between gap-6 py-4 font-serif text-[2rem] leading-tight sm:text-[2.5rem]"
                            >
                              <span className={active ? "italic" : ""}>{t(item.key)}</span>
                              <span aria-hidden className="font-sans text-[0.6875rem] tracking-[0.2em] text-stone">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </nav>

                  <motion.div
                    className="container-page flex flex-col gap-6 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                  >
                    <LanguageSwitcher className="-ml-2" />
                    <LinkButton href={bookingHref} onClick={() => setOpen(false)}>
                      {t("consultation")}
                    </LinkButton>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
