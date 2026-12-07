import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navItems } from "@/lib/navigation-items";
import { contactConfig, phoneHref, telegramHref } from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();
  const { phone, email, telegram } = contactConfig;
  const hasContacts = Boolean(phone || email || telegram);

  return (
    <footer className="bg-charcoal text-white">
      <div className="container-page pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label={t("nav.home")} className="inline-block">
              <Wordmark tone="light" tagline={t("nav.tagline")} />
            </Link>
            <p className="mt-8 max-w-sm text-white/70">{t("footer.description")}</p>
          </div>

          <nav aria-label={t("footer.navigation")} className="md:col-span-3 md:col-start-7">
            <h2 className="eyebrow font-sans text-sand">{t("footer.navigation")}</h2>
            <ul className="mt-6 space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="text-white/80 transition-colors hover:text-white">
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow font-sans text-sand">{t("footer.contact")}</h2>
            <address className="mt-6 space-y-3 not-italic text-white/80">
              <p>{t("contacts.address")}</p>
              {phone ? (
                <p>
                  <a href={phoneHref(phone)} className="transition-colors hover:text-white">{phone}</a>
                </p>
              ) : null}
              {email ? (
                <p>
                  <a href={`mailto:${email}`} className="transition-colors hover:text-white">{email}</a>
                </p>
              ) : null}
              {telegram ? (
                <p>
                  <a href={telegramHref(telegram)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    Telegram · @{telegram}
                  </a>
                </p>
              ) : null}
              {!hasContacts ? <p className="text-white/60">{t("contacts.notConfigured")}</p> : null}
            </address>
          </div>
        </div>

        <div aria-hidden className="mt-20 select-none overflow-hidden">
          <p className="font-serif text-[clamp(3.5rem,13vw,12rem)] leading-[0.85] tracking-[0.04em] text-white/[0.06]">
            DR. SURNAME
          </p>
        </div>

        <div className="mt-8 grid gap-6 border-t border-line-light pt-8 text-[0.8125rem] text-white/60 md:grid-cols-12">
          <p className="md:col-span-6">{t("footer.disclaimer")}</p>
          <p className="md:col-span-4">{t("footer.placeholderNote")}</p>
          <p className="md:col-span-2 md:text-right">© {year} · {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
