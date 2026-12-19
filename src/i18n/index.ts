import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './en';
import deTranslations from './de';
import { DEFAULT_LANG, detectPreferredLang, splitLocale } from './locale';

// The language is part of the URL (/de/..., /en/...). LocaleLayout calls
// changeLanguage when the route changes; the initial value is read from the
// URL so the first render is already right. No browser language detector
// plugin and no geolocation lookup: both were overridden by the URL anyway
// and the geolocation call sent every first visit to a third party.
// initImmediate: false makes init synchronous; the default deferred init
// would finish after LocaleLayout's changeLanguage and overwrite it.
i18n.use(initReactI18next).init({
  lng: splitLocale(window.location.pathname).lang ?? detectPreferredLang(),
  fallbackLng: DEFAULT_LANG,
  initImmediate: false,
  resources: {
    en: { common: enTranslations },
    de: { common: deTranslations },
  },
  ns: ['common'],
  defaultNS: 'common',
  interpolation: {
    escapeValue: false, // React already escapes rendered strings
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
