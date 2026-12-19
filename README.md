# getabrax.com

Marketing website for Abrax (software for property maintenance teams).
Vite + React 19 + TypeScript, Tailwind CSS 4, react-router 7, react-i18next.
Deployed on Vercel as a single-page app (`vercel.json` rewrites everything to
`index.html`).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build -> dist/
npm run preview    # serve dist/
npm run lint
```

Environment (`.env`, see `.env.example`):

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Waiting-list edge functions (`supabase/functions`) |
| `VITE_FORM_ENDPOINT` | URL of the PHP mail handler for the contact / demo form. Unset: the form shows the e-mail fallback instead of sending. |

## URLs

Every page lives under a language prefix. `/` and old unprefixed paths
redirect to the visitor's preferred language (stored choice, then browser
language). An explicit `/de/...` link always opens in German.

| Page | German | English |
|---|---|---|
| Home | `/de` | `/en` |
| Feature deep links (open the showcase on that view) | `/de/winterdienst`, `/de/schluessel`, `/de/offline`, `/de/muelltonnen`, `/de/schadensmeldung`, `/de/zaehlerstaende`, `/de/objekt`, `/de/einsatzplanung`, `/de/nachweis`, `/de/dashboard` | `/en/winter-service`, `/en/keys`, `/en/offline`, `/en/waste-collection`, `/en/damage-reporting`, `/en/meter-readings`, `/en/property`, `/en/planning`, `/en/reports`, `/en/dashboard` |
| Contact and demo request | `/de/contact` (`?topic=demo` preselects the demo request) | `/en/contact` |
| About | `/de/about` | `/en/about` |
| Legal | `/de/privacy-policy`, `/de/terms-of-service`, `/de/cookie-policy`, `/de/gdpr`, `/de/delete-account` | same under `/en` |
| Pricing draft (unlinked, noindex) | `/de/pricing` | `/en/pricing` |

Feature slugs are defined once in `src/content/showcase.ts`; either language's
slug is accepted under either prefix.

## Where things live

```
src/
  config/site.ts          destinations: app sign-in, contact e-mail, form endpoint
  content/showcase.ts     showcase views (ids, slugs, web/mobile surface)
  content/screenshots.ts  screenshot lookup by `<view>-<lang>` file name
  content/pricing.ts      draft plans, feature matrix, add-ons (structure + prices)
  i18n/de.ts, en.ts       all copy; legal texts in i18n/legal/
  i18n/locale.ts          language helpers (URL prefix, detection, hooks)
  components/layout/      Header, Footer, LanguageSwitcher, LocaleLayout, PageTemplate
  components/landing/     home page sections, ProductShowcase, Lightbox
  components/pages/       LandingPage, ContactPage, AboutPage, PricingPage, LegalPage
  components/waitlist/    waiting-list modal (Supabase edge function + ALTCHA)
  hooks/usePageMeta.ts    title, description, robots, canonical + hreflang per page
server/formular/index.php PHP mail handler for the contact form (deployed by hand, not by Vercel)
public/robots.txt, sitemap.xml
```

## Product screenshots

Captures go into `src/assets/screenshots/` named `<key>-<lang>.webp` (or
`.png`/`.jpg`/`.avif`). Keys:

| Key | Screen | Surface |
|---|---|---|
| `hero` | Web dashboard with today's jobs (falls back to `dashboard`) | web |
| `dashboard`, `planning`, `winter`, `report`, `property`, `waste`, `meters` | showcase views | web |
| `keys`, `mobile`, `fault` | showcase views | mobile |
| `walk-plan`, `walk-mobile`, `walk-report` | the three walkthrough steps | web, mobile, web |

A view without a capture renders its text only; a view with only the other
language's capture shows it with a note. Keep real customer data, live QR
codes and browser chrome out of every capture; aim for 1600 px wide web shots
and 1080 px tall phone shots, WebP quality 80.

Current captures (2026-12-19) come from the owner's test company with tidied
sample data. The signed-in user's name was replaced in the rendered page
(Max Mustermann / John Doe) before each capture; `keys-en.jpg` is a phone
capture in which the name in the activity log was repainted the same way.
`fault-*.png` is the public QR reporting form captured in a desktop browser
and cropped to the form. Still missing: `winter-*`, `report-*`, `mobile-*`,
`walk-*` and `keys-de` (the German page shows the English key capture).

## Contact / demo form

The site is static, so `src/components/pages/ContactPage.tsx` posts
`FormData` (`name`, `company`, `email`, `phone`, `topic`, `message`, `lang`,
honeypot `_gotcha`) to the PHP handler in `server/formular/index.php`, which
mails it to `info@abrax.one`. The handler is versioned here but must be
uploaded to the hosting webspace by hand; Vercel does not run PHP.

One-time setup on the hosting provider (same pattern as balkos-service.de):

1. Create a subdomain such as `formular.abrax.one`, point it at a webspace
   folder and enable HTTPS.
2. Upload `server/formular/index.php` into that folder as `index.php`.
3. Create the mailbox `noreply@abrax.one` and select it as the subdomain's
   outgoing site e-mail; it must equal `SENDER` in the handler.
4. Make sure the SPF record of `abrax.one` includes the hosting provider's
   include, so the mail from the webspace passes SPF/DMARC at `info@abrax.one`.
5. Set `VITE_FORM_ENDPOINT=https://formular.abrax.one/` in Vercel and rebuild.

The handler only accepts POSTs whose `Origin` is `https://getabrax.com` or
`https://www.getabrax.com` (`ALLOWED_ORIGINS`). Local testing therefore needs
the origin added temporarily or a local PHP server.

## Waiting list

The primary call to action opens the waiting-list modal. It posts to the
`waitlist-submit` Supabase edge function (ALTCHA-protected), which requires
at least one platform choice; the question therefore stays in the form.
Edge functions and the table migration are in `supabase/`.

## Analytics

None. If consent-aware analytics is added later, suggested events: primary
CTA click (placement), showcase view selected (view id), waitlist submit
success, contact form submit success. Never send names, e-mails or free text.
