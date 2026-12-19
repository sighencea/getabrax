import type { Lang } from '../i18n/locale';

// One entry per product view in the interactive showcase. Copy lives in the
// locale files under `showcase.views.<id>`; screenshots are looked up by id
// (see screenshots.ts). `primary` views are the tabs, the rest appear in the
// compact secondary list. `slugs` give each view a stable, shareable URL:
// /de/winterdienst, /en/winter-service. Either slug is accepted in either
// language, so an old link keeps working after a language switch.
export interface ShowcaseView {
  id: string;
  slugs: Record<Lang, string>;
  primary: boolean;
  // Which app the capture should come from. Drives the frame proportions.
  surface: 'web' | 'mobile';
}

export const SHOWCASE_VIEWS: readonly ShowcaseView[] = [
  { id: 'dashboard', slugs: { de: 'dashboard', en: 'dashboard' }, primary: true, surface: 'web' },
  { id: 'planning', slugs: { de: 'einsatzplanung', en: 'planning' }, primary: true, surface: 'web' },
  { id: 'winter', slugs: { de: 'winterdienst', en: 'winter-service' }, primary: true, surface: 'web' },
  { id: 'keys', slugs: { de: 'schluessel', en: 'keys' }, primary: true, surface: 'mobile' },
  { id: 'mobile', slugs: { de: 'offline', en: 'offline' }, primary: true, surface: 'mobile' },
  { id: 'report', slugs: { de: 'nachweis', en: 'reports' }, primary: true, surface: 'web' },
  { id: 'property', slugs: { de: 'objekt', en: 'property' }, primary: false, surface: 'web' },
  { id: 'waste', slugs: { de: 'muelltonnen', en: 'waste-collection' }, primary: false, surface: 'web' },
  { id: 'meters', slugs: { de: 'zaehlerstaende', en: 'meter-readings' }, primary: false, surface: 'web' },
  { id: 'fault', slugs: { de: 'schadensmeldung', en: 'damage-reporting' }, primary: false, surface: 'mobile' },
];

export const DEFAULT_VIEW_ID = SHOWCASE_VIEWS[0].id;

export function findViewBySlug(slug: string | undefined): ShowcaseView | null {
  if (!slug) return null;
  return SHOWCASE_VIEWS.find(v => v.slugs.de === slug || v.slugs.en === slug) ?? null;
}

export function findViewById(id: string): ShowcaseView {
  return SHOWCASE_VIEWS.find(v => v.id === id) ?? SHOWCASE_VIEWS[0];
}

export function viewPath(view: ShowcaseView, lang: Lang): string {
  return `/${view.slugs[lang]}`;
}
