import type { Lang } from '../i18n/locale';

// Product screenshots live in src/assets/screenshots/ and are named
// `<key>-<lang>.<ext>`, e.g. `dashboard-de.webp`, `winter-en.png`.
// Drop a file there and the matching view picks it up; nothing else to wire.
// Keys are the showcase view ids (src/content/showcase.ts) plus the
// walkthrough steps `walk-plan`, `walk-mobile`, `walk-report`.
const files = import.meta.glob<string>('../assets/screenshots/*.{webp,png,jpg,avif}', {
  eager: true,
  import: 'default',
  query: '?url',
});

const byName = new Map<string, string>();
Object.entries(files).forEach(([path, url]) => {
  const name = path.split('/').pop()?.replace(/\.(webp|png|jpg|avif)$/, '');
  if (name) byName.set(name, url);
});

export interface Screenshot {
  src: string;
  // Language of the captured interface. Differs from the page language when
  // only the other capture exists; the UI then labels it honestly.
  uiLang: Lang;
}

export function findScreenshot(key: string, lang: Lang): Screenshot | null {
  const exact = byName.get(`${key}-${lang}`);
  if (exact) return { src: exact, uiLang: lang };
  const other: Lang = lang === 'de' ? 'en' : 'de';
  const fallback = byName.get(`${key}-${other}`);
  if (fallback) return { src: fallback, uiLang: other };
  return null;
}
