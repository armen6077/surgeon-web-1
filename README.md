# Dr. Sahakyan — Plastic & Aesthetic Surgery (Yerevan)

Multilingual (hy / ru / en) personal-brand website built with Next.js 16 (App Router),
TypeScript, Tailwind CSS v4, Motion, next-intl, React Hook Form + Zod and Nodemailer.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in contact details and SMTP credentials
npm run dev                  # http://localhost:3000 → redirects to /hy
npm run build && npm start   # production
```

## What is a placeholder (replace before launch)

| Item | Where |
| --- | --- |
| Doctor name / wordmark `DR. SURNAME` | `src/lib/site.ts`, `messages/*.json` (`meta.siteName`), footer watermark in `src/components/layout/Footer.tsx` |
| Portrait and procedure photos (Unsplash stock) | `src/lib/images.ts` — swap for files in `public/images/doctor` and `public/images/procedures` |
| Before/after images (neutral SVG illustrations) | `src/lib/results.ts`, `public/images/results` — use only photographs published with written patient consent, then set `placeholder={false}` on `BeforeAfterSlider` |
| Biography, education, experience, certifications, achievements | `messages/*.json` → `about`, and `src/app/[locale]/about/page.tsx` |
| Prices (`null` = "to be confirmed") | `src/lib/procedures.ts` (`priceFrom`, `consultationPrice`) and remove the notice in `messages/*.json` → `prices.notice` |
| Procedure details (preparation, recovery, risks) | `messages/*.json` → `procedures.detail.detailsText` |
| Address and opening hours | `messages/*.json` → `contacts.address`, `contacts.hours` |

All medical content must be reviewed and approved by the surgeon. Do not add treatment
guarantees or clinical claims.

## Contact channels

Configured with environment variables (see `.env.example`):

- **Email form** → `POST /api/consultation` validates with the shared Zod schema and sends via
  Nodemailer using server-only `SMTP_*` variables. If SMTP is not configured the API returns
  503 and the form tells the visitor honestly that online requests are unavailable.
- **WhatsApp** → `https://wa.me/<NEXT_PUBLIC_WHATSAPP>?text=<localized message>`
- **Telegram** → `https://t.me/<NEXT_PUBLIC_TELEGRAM>`
- **Phone** → `tel:<NEXT_PUBLIC_PHONE>`

A channel without a value is shown as "coming soon", never as a dead link.

The API has a basic in-memory rate limit (per server instance) and a honeypot field.

## Structure

```
messages/{hy,ru,en}.json       translations (en.json types all keys)
src/i18n/                      next-intl routing, request config, navigation
src/proxy.ts                   locale routing (Next 16 "proxy", formerly middleware)
src/app/[locale]/              pages: home, about, procedures, procedures/[slug], results, prices, contacts
src/app/api/consultation/      email endpoint
src/components/{layout,home,procedures,gallery,booking,ui}
src/lib/                       site config, procedures, results, SEO helpers, Zod schema, mailer
```
