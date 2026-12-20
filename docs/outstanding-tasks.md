# Outstanding tasks (getabrax.com)

Open items for the marketing site. Tick or delete a line when it is done.

## Launch blockers

- [ ] **Contact / demo form backend.** Subdomain `contactform.abrax.one` and the
      PHP upload are done (2026-12-20); SPF already covers one.com. Left: re-upload
      the handler with `SENDER = info@abrax.one`, set `VITE_FORM_ENDPOINT` in Vercel,
      redeploy, then one live test submission. Until then the contact page shows
      the e-mail fallback instead of the form.
- [ ] **German legal pages still contain placeholders** (`[FIRMENNAME_PLATZHALTER]`,
      `[DATUM_PLATZHALTER]`, `[RECHTLICH_EMAIL_PLATZHALTER]`, `[FIRMENADRESSE_PLATZHALTER]`,
      `[GERICHTSBARKEIT_PLATZHALTER]`, `[DPO_KONTAKT_PLATZHALTER]`) in `src/i18n/legal/de.ts`.
      The English versions carry real values (info@getabrax.com, March 19, 2026).
- [ ] **No Impressum page.** Required for a commercial site aimed at Germany
      (§ 5 DDG). Needs legal entity, address, contact, register and VAT details.

## Content and assets

- [ ] **Product screenshots** still missing (drop into `src/assets/screenshots/`,
      names in the README):
      - `keys-de`: German Schlüsseldetails of the Shed Key from the phone; until
        then the German page shows the English capture with a note.
      - `mobile-de/en`: phone capture of a job while the phone is offline (the
        banner "Du bist offline, N Änderungen werden später synchronisiert");
        the view renders text only until the files exist.
      - `walk-mobile-de`: German version of the phone completion form (English
        one is in place and shown on the German page with a note).
- [ ] **Deploy the app fix** in the abrax repo: web winter task detail page now has
      an admin Edit button and shows the completion type label instead of the raw
      value. Until it is deployed, winter task titles can only be changed in the
      mobile app.
- [ ] Optional data tidy-up in the test company: the completed winter visits of
      the old test tasks keep their old titles ("Bine", "Mastermind", "Salt only")
      in the activity feed and in property reports; the dashboard captures have
      them replaced in the page. Old completed regular tasks ("Fiadh test 3",
      "TEST custom recurrence 14 days") still appear in the Evergreen Wohnbau
      property report.
- [ ] Decide net vs gross prices and the feature allocation on the internal
      `/pricing` draft before linking it publicly.

## Housekeeping

- [ ] Rename the npm package in `package.json` (`component-forge` is the template name).
- [ ] Template leftovers never used by the site: `src/hooks/use-mobile.ts`,
      `src/lib/utils.ts`, `components.json`, and the unused dependencies they came with
      (three, recharts, embla, dnd-kit, cmdk, vaul, sonner, input-otp, react-day-picker,
      react-resizable-panels, date-fns, uuid, next-themes). Removing them shrinks
      `npm install`, not the bundle (Vite tree-shakes unused imports).
- [ ] Analytics: none installed. If added, keep it consent-aware; suggested events
      are listed in the README.
