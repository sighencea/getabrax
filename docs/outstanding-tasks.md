# Outstanding tasks (getabrax.com)

Open items for the marketing site. Tick or delete a line when it is done.

## Launch blockers

- [ ] **Contact / demo form backend.** Create the form subdomain (for example
      `formular.abrax.one`), upload `server/formular/index.php`, set the sender
      mailbox `noreply@abrax.one` as the subdomain's outgoing site e-mail, add the
      hosting provider's SPF include to `abrax.one`, then set `VITE_FORM_ENDPOINT`
      in Vercel and redeploy. Steps are in the README. Until then the contact page
      shows the e-mail fallback instead of the form.
- [ ] **German legal pages still contain placeholders** (`[FIRMENNAME_PLATZHALTER]`,
      `[DATUM_PLATZHALTER]`, `[RECHTLICH_EMAIL_PLATZHALTER]`, `[FIRMENADRESSE_PLATZHALTER]`,
      `[GERICHTSBARKEIT_PLATZHALTER]`, `[DPO_KONTAKT_PLATZHALTER]`) in `src/i18n/legal/de.ts`.
      The English versions carry real values (info@getabrax.com, March 19, 2026).
- [ ] **No Impressum page.** Required for a commercial site aimed at Germany
      (§ 5 DDG). Needs legal entity, address, contact, register and VAT details.

## Content and assets

- [ ] **Product screenshots** still missing (drop into `src/assets/screenshots/`,
      names in the README):
      - `winter-de/en`: a completed winter visit. In the test company, create the
        winter job "Gehweg räumen und streuen" at Wohnanlage Lindenhof, assign it
        to Thomas Berger and complete it from the phone with the grit amount and
        two photos. Creating and completing tasks was blocked for the assistant.
      - `walk-plan-de/en` and `walk-report-de/en`: the same Lindenhof job before
        and after completion (web views).
      - `report-de/en`: first page of a generated property or winter report PDF
        with the sample data ("Download PDF" in the property export dialog).
      - `keys-de`: German Schlüsseldetails of the Shed Key from the phone; until
        then the German page shows the English capture with a note.
      - `mobile-de/en` and `walk-mobile-de/en`: skipped for now, the views render
        text only until the files exist.
      - `dashboard-*`: retake after the three winter test tasks ("Bine",
        "Mastermind", "Salt only") are renamed or completed; they cannot be
        edited from the web app.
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
