/**
 * Public site configuration. Contact channels come from NEXT_PUBLIC_* env
 * variables (see .env.example); a channel without a value is not rendered as
 * a link, so the site never shows a dead button.
 */
export const siteConfig = {
  name: "Dr. Sahakyan",
  wordmark: "DR. Hovhannes Sahakyan",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  city: "Yerevan",
  country: "AM",
};

export const contactConfig = {
  phone: process.env.NEXT_PUBLIC_PHONE?.trim() || null,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "") || null,
  telegram: process.env.NEXT_PUBLIC_TELEGRAM?.replace(/^@/, "").trim() || null,
  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || null,
};

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function telegramHref(username: string) {
  return `https://t.me/${username}`;
}
