import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL } from '../config/site';
import { LANGS, localePath, splitLocale, type Lang } from '../i18n/locale';

interface PageMeta {
  title: string;
  description: string;
  // Internal or draft pages: no indexing, no canonical/alternate links.
  noindex?: boolean;
  // Path (without locale prefix) of this page in each language, when it
  // differs between languages (feature deep links). Defaults to the current path.
  altPaths?: Partial<Record<Lang, string>>;
}

function upsertMeta(selector: string, attrs: Record<string, string>): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el!.setAttribute(key, value));
  return el;
}

function removeManagedLinks(): void {
  document.head.querySelectorAll('link[data-managed="page-meta"]').forEach(el => el.remove());
}

function addLink(rel: string, href: string, hreflang?: string): void {
  const link = document.createElement('link');
  link.rel = rel;
  link.href = href;
  if (hreflang) link.hreflang = hreflang;
  link.dataset.managed = 'page-meta';
  document.head.appendChild(link);
}

// Writes title, description, robots, Open Graph and canonical/hreflang tags
// for the current page. Lives in the document head only while the page is
// mounted; the next page overwrites it.
export function usePageMeta({ title, description, noindex = false, altPaths }: PageMeta): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const { lang, rest } = splitLocale(pathname);
    const currentLang = lang ?? 'en';
    const pathFor = (l: Lang) => altPaths?.[l] ?? rest;

    document.title = title;
    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noindex ? 'noindex, nofollow' : 'index, follow',
    });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });
    upsertMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: currentLang === 'de' ? 'de_DE' : 'en_US',
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: `${SITE_URL}${localePath(currentLang, pathFor(currentLang))}`,
    });

    removeManagedLinks();
    if (!noindex) {
      addLink('canonical', `${SITE_URL}${localePath(currentLang, pathFor(currentLang))}`);
      LANGS.forEach(l => addLink('alternate', `${SITE_URL}${localePath(l, pathFor(l))}`, l));
      addLink('alternate', `${SITE_URL}${localePath('en', pathFor('en'))}`, 'x-default');
    }

    return removeManagedLinks;
  }, [pathname, title, description, noindex, altPaths]);
}
