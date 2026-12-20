# Outstanding tasks (getabrax.com)

Open items for the marketing site. Tick or delete a line when it is done.

## Launch blockers

- [x] **Contact / demo form backend.** Done 2026-12-20: `contactform.abrax.one`
      on one.com (PHP 8.4, outgoing mail info@abrax.one), `VITE_FORM_ENDPOINT` set in
      the getabrax Vercel project, live test submission with umlauts arrived intact.
- [ ] **German legal pages still contain placeholders** (`[FIRMENNAME_PLATZHALTER]`,
      `[DATUM_PLATZHALTER]`, `[RECHTLICH_EMAIL_PLATZHALTER]`, `[FIRMENADRESSE_PLATZHALTER]`,
      `[GERICHTSBARKEIT_PLATZHALTER]`, `[DPO_KONTAKT_PLATZHALTER]`) in `src/i18n/legal/de.ts`.
      The English versions carry real values (info@getabrax.com, March 19, 2026).
- [ ] **No Impressum page.** Required for a commercial site aimed at Germany
      (§ 5 DDG). Needs legal entity, address, contact, register and VAT details.

## Content and assets

- [x] **Product screenshots**: complete in both languages (26 files, 2026-12-20).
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
- [ ] Feature allocation on the internal `/pricing` draft: to be agreed with the
      co-founder before the page goes public. Price display is decided: net,
      VAT added at checkout (2026-12-20).

## Housekeeping

- [ ] Rename the npm package in `package.json` (`component-forge` is the template name).
- [ ] Template leftovers never used by the site: `src/hooks/use-mobile.ts`,
      `src/lib/utils.ts`, `components.json`, and the unused dependencies they came with
      (three, recharts, embla, dnd-kit, cmdk, vaul, sonner, input-otp, react-day-picker,
      react-resizable-panels, date-fns, uuid, next-themes). Removing them shrinks
      `npm install`, not the bundle (Vite tree-shakes unused imports).
- [ ] Analytics: none installed. If added, keep it consent-aware; suggested events
      are listed in the README.
