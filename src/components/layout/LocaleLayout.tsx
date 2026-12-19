import { useEffect } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { detectPreferredLang, isLang, rememberLang } from '../../i18n/locale';

// Every page lives under /de or /en. A path without a known prefix (an old
// link such as /contact, or a typo) is sent to the same path in the
// visitor's preferred language, so nothing that used to work breaks.
export const LocaleLayout = () => {
  const { lang } = useParams<{ lang: string }>();
  const { pathname, search, hash } = useLocation();
  const { i18n } = useTranslation();
  const valid = isLang(lang);

  useEffect(() => {
    if (!valid) return;
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
    document.documentElement.lang = lang;
    rememberLang(lang);
  }, [valid, lang, i18n]);

  if (!valid) {
    return <Navigate to={`/${detectPreferredLang()}${pathname}${search}${hash}`} replace />;
  }

  return <Outlet />;
};

export const RootRedirect = () => {
  const { search, hash } = useLocation();
  return <Navigate to={`/${detectPreferredLang()}${search}${hash}`} replace />;
};
