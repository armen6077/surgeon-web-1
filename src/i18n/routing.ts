import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["hy", "ru", "en"],
  defaultLocale: "hy",
  localePrefix: "always",
  // The site always opens in Armenian; visitors switch language in the header.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
