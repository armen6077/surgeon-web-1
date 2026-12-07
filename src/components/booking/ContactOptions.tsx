import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { contactConfig, phoneHref, telegramHref, whatsappHref } from "@/lib/site";

type Channel = {
  key: "email" | "whatsapp" | "telegram" | "phone";
  icon: ReactNode;
  href: string | null;
  external?: boolean;
  detail?: string | null;
};

/**
 * The four contact channels. A channel whose env value is missing is shown
 * as "coming soon" text, never as a clickable dead link.
 */
export function ContactOptions() {
  const t = useTranslations("contacts");
  const { whatsapp, telegram, phone } = contactConfig;
  const iconClass = "size-5";

  const channels: Channel[] = [
    {
      key: "email",
      icon: <Mail aria-hidden className={iconClass} strokeWidth={1.25} />,
      href: "#booking-form",
      detail: contactConfig.email,
    },
    {
      key: "whatsapp",
      icon: <MessageCircle aria-hidden className={iconClass} strokeWidth={1.25} />,
      href: whatsapp ? whatsappHref(whatsapp, t("whatsappMessage")) : null,
      external: true,
    },
    {
      key: "telegram",
      icon: <Send aria-hidden className={iconClass} strokeWidth={1.25} />,
      href: telegram ? telegramHref(telegram) : null,
      external: true,
      detail: telegram ? `@${telegram}` : null,
    },
    {
      key: "phone",
      icon: <Phone aria-hidden className={iconClass} strokeWidth={1.25} />,
      href: phone ? phoneHref(phone) : null,
      detail: phone,
    },
  ];

  return (
    <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
      {channels.map((c) => {
        const body = (
          <>
            <span className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center border border-line text-charcoal transition-colors duration-500 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white">
                {c.icon}
              </span>
              {c.href ? (
                <ArrowUpRight
                  aria-hidden
                  className="size-5 text-stone transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal"
                  strokeWidth={1.25}
                />
              ) : null}
            </span>
            <span className="mt-8 block font-serif text-2xl">{t(`channels.${c.key}.title`)}</span>
            <span className="mt-2 block text-[0.9375rem] text-stone">
              {c.href ? (c.detail ?? t(`channels.${c.key}.text`)) : t("notConfigured")}
            </span>
            {c.href ? (
              <span className="mt-6 block text-[0.75rem] font-medium uppercase tracking-[0.16em]">
                {t(`channels.${c.key}.action`)}
              </span>
            ) : null}
          </>
        );

        return (
          <li key={c.key} className="bg-white">
            {c.href ? (
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block h-full p-6 transition-colors duration-500 hover:bg-mist md:p-8"
              >
                {body}
              </a>
            ) : (
              <div className="h-full p-6 opacity-70 md:p-8">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
