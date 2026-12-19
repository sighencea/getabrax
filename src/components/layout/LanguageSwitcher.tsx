import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { LANGS, localePath, rememberLang, splitLocale, useLang, type Lang } from '../../i18n/locale';
import { findViewBySlug, viewPath } from '../../content/showcase';

interface LanguageSwitcherProps {
  variant?: 'header' | 'footer';
  onNavigate?: () => void;
}

// Builds the same page in the other language. Feature deep links keep their
// view: /de/winterdienst becomes /en/winter-service.
function translatedPath(pathname: string, target: Lang): string {
  const { rest } = splitLocale(pathname);
  const view = findViewBySlug(rest.replace(/^\//, ''));
  return localePath(target, view ? viewPath(view, target) : rest);
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'header',
  onNavigate,
}) => {
  const { t } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const current = useLang();

  const base =
    variant === 'header'
      ? 'px-2 py-1 text-sm font-medium rounded-md transition-colors'
      : 'px-2 py-1 text-xs rounded transition-colors';
  const active =
    variant === 'header' ? 'text-blue-700 bg-blue-50' : 'text-white bg-gray-700';
  const idle =
    variant === 'header'
      ? 'text-gray-600 hover:text-blue-700 hover:bg-gray-50'
      : 'text-gray-400 hover:text-white';

  return (
    <nav aria-label={t('languageSwitcher.label')} className="flex items-center gap-1">
      {LANGS.map((lang, index) => (
        <React.Fragment key={lang}>
          {index > 0 && <span aria-hidden="true" className="text-gray-300">|</span>}
          <Link
            to={{ pathname: translatedPath(pathname, lang), search, hash }}
            hrefLang={lang}
            lang={lang}
            aria-current={lang === current ? 'true' : undefined}
            aria-label={t(`languageSwitcher.${lang}`)}
            onClick={() => {
              rememberLang(lang);
              onNavigate?.();
            }}
            className={`${base} ${lang === current ? active : idle}`}
          >
            {t(`languageSwitcher.${lang}Short`)}
          </Link>
        </React.Fragment>
      ))}
    </nav>
  );
};
