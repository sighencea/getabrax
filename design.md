# Design: Abrax

The locked system. Every Hallmark run reads this first and pages share it: the web app
(`apps/web`), the mobile app (`apps/mobile`) and the marketing site (the `getabrax` repo).
Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: app screen (web dashboard, 2026-12); the marketing site deals its own shape per page
- Theme: Furrow (Hallmark catalogue, by request)
- Axes: light/grotesk-sans/warm · posture: committed

## Tokens
`apps/web/src/styles/hallmark/tokens.css` is the source of truth (scoped under `html[data-ui="furrow"]`
while the per-user switch runs; the marketing site declares the same values on `:root`). The roles:
```css
:root {
  --color-paper: oklch(96% 0.011 85);  --color-paper-2: oklch(99.5% 0.005 85);  --color-paper-3: oklch(92% 0.016 85);
  --color-ink: oklch(18% 0.006 60);  --color-ink-2: oklch(28% 0.008 60);  --color-muted: oklch(44% 0.012 60);  --color-rule: oklch(88% 0.013 85);
  --color-accent: oklch(70% 0.19 40);  --color-accent-ink: oklch(18% 0.006 60);  --color-accent-soft: oklch(91% 0.05 50);  --color-focus: oklch(60% 0.19 40);
  --color-green: oklch(48% 0.11 150);  --color-green-soft: oklch(92% 0.04 150);
  --color-error: oklch(52% 0.19 27);  --color-success: oklch(50% 0.12 150);
  --font-display: "Red Hat Display", "Red Hat Text", ui-sans-serif, sans-serif;  --font-body: "Red Hat Text", ui-sans-serif, system-ui, sans-serif;  --font-outlier: "Red Hat Mono", ui-monospace, monospace;
  --radius-card: 10px;  --radius-entry: 14px;  --radius-pill: 6px;  --rule-hair: 1px;
  --shadow-card: 0 1px 2px oklch(18% 0.006 60 / 0.08), 0 14px 28px -16px oklch(18% 0.006 60 / 0.28);
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`.
Fonts are self-hosted (`@fontsource/red-hat-*`), never loaded from Google Fonts or Fontshare.

## Controls
- Primary: tangerine fill (`--color-accent`) with ink text, a lit inset top edge · 6px radius · 48px on marketing pages, 36 to 40px in the app
- Secondary: paper-2 with a 1px `--color-rule` border and the same lit edge · same radius and height
- Tangerine is a fill with ink on it: the primary, the selected tab, the open or next item, the focus ring. Never as type.
- Green (`--color-green`) marks what is done or in date. Red (`--color-error`) marks overdue and failure.
- Figures that get copied onto a form (times, dates, kg, tag numbers) set in Red Hat Mono, tabular. Labels, chips, tabs and heads never mono, never uppercase.

## Motion
- Character: still in the app (state changes only, `--dur-micro` and `--dur-short`); one landing animation on the marketing hero at most; under reduced motion everything ends at once.

## Brand
- Logo system v1.1 (orange), adopted 2026-12-28. Palette: Charcoal `#202124`, Ember `#AD4019`,
  Abrax Orange `#FC6F38`, Peach `#FFE5D8`, Ivory `#FAF8F5`. The Furrow accent token is the same
  colour (`oklch(70% 0.19 40)` is `#fc6b33`); paper and ink are the warm reading of Ivory and Charcoal.
- Wordmark: Inter Bold. Symbol: the outlined A with the crossing (flat; the "Primary" variant with the
  shaded crossing is for marketing only, the app uses Flat).
- Sources: `apps/web/public/brand/*.svg` (every logo variant plus the icon SVGs), spec sheet in
  `docs/brand/`. The same SVGs sit in the getabrax repo under `public/brand/`.
- In the apps the referenced filenames did not change: `Abrax_logo_color.png` is now the horizontal
  flat logo, `Abrax_logo_text_white.png` the white wordmark, `abrax_icon_blur.png` the orange symbol,
  the `icon-*` and favicon files are the charcoal tile icons. Mobile `assets/` (icon, adaptive icon on
  charcoal, splash on ivory, white notification silhouette) need a store build to ship.

- Android adaptive icon: the launcher shows only the inner two thirds of the 1024 foreground, so
  `apps/mobile/assets/adaptive-icon.png` is rendered from `apps/web/public/brand/icon-android-adaptive.svg`
  (the graphite gradient full-bleed, the symbol at 470px) with the config background `#202124`. The
  logo system's "maskable" file is sized for the web PWA safe zone (80%) and clips on Android; do not
  reuse it there. Render with any SVG rasteriser at 1024 (sharp was used, no repo dependency).

## Exports
`tokens.css` in `apps/web/src/styles/hallmark/`. Tailwind v3 utilities for the roles are in `apps/web/tailwind.config.js`
(`paper`, `ink`, `muted`, `rule`, `accent`, `signal-green`, `font-display`, `font-figure`, `rounded-card`, `rounded-key`, `shadow-card`).
The marketing site (Tailwind v4) maps the same roles in `@theme static`, per Hallmark `export-formats.md`.
