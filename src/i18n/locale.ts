import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';

export const LANGS = ['de', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'en';

// Same key i18next used before, so returning visitors keep their choice.
const STORAGE_KEY = 'i18nextLng';

export function isLang(value: string | undefined | null): value is Lang {
  return value === 'de' || value === 'en';
}

function storedLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function rememberLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Private mode or blocked storage: the URL still carries the language.
  }
}

// Used only for the bare "/" redirect. Explicit locale URLs always win,
// so a shared German link opens in German regardless of this result.
export function detectPreferredLang(): Lang {
  const stored = storedLang();
  if (stored) return stored;
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const candidate of candidates) {
    const base = candidate?.toLowerCase().split('-')[0];
    if (isLang(base)) return base;
  }
  return DEFAULT_LANG;
}

export function splitLocale(pathname: string): { lang: Lang | null; rest: string } {
  const [, first = '', ...others] = pathname.split('/');
  if (isLang(first)) {
    const rest = '/' + others.join('/');
    return { lang: first, rest: rest === '/' ? '' : rest.replace(/\/$/, '') };
  }
  return { lang: null, rest: pathname.replace(/\/$/, '') };
}

// localePath('de', '/contact') -> '/de/contact'; localePath('de', '') -> '/de'
export function localePath(lang: Lang, path = ''): string {
  if (!path || path === '/') return `/${lang}`;
  return `/${lang}${path.startsWith('/') ? path : `/${path}`}`;
}

export function useLang(): Lang {
  const { pathname } = useLocation();
  return splitLocale(pathname).lang ?? DEFAULT_LANG;
}

export function useLocalePath(): (path?: string) => string {
  const lang = useLang();
  return useCallback((path = '') => localePath(lang, path), [lang]);
}
