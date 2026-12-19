import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLocalePath } from '../../i18n/locale';
import { APP_SIGN_IN_URL, CONTACT_EMAIL } from '../../config/site';
import { LanguageSwitcher } from './LanguageSwitcher';
import logoImage from '../../assets/images/logo/Abrax_logo_horizontal_alternative_dark.png';

interface FooterLink {
  label: string;
  to?: string;
  href?: string;
}

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const localePath = useLocalePath();
  const year = new Date().getFullYear();

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t('footer.product'),
      links: [
        { label: t('footer.links.features'), to: localePath('/#funktionen') },
        { label: t('footer.links.howItWorks'), to: localePath('/#so-funktionierts') },
        { label: t('footer.links.faq'), to: localePath('/#faq') },
        { label: t('footer.links.pricing'), to: localePath('/pricing') },
        { label: t('footer.links.signIn'), href: APP_SIGN_IN_URL },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { label: t('footer.links.about'), to: localePath('/about') },
        { label: t('footer.links.contact'), to: localePath('/contact') },
        { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
    {
      title: t('footer.legal'),
      links: [
        { label: t('footer.links.privacyPolicy'), to: localePath('/privacy-policy') },
        { label: t('footer.links.termsOfService'), to: localePath('/terms-of-service') },
        { label: t('footer.links.cookiePolicy'), to: localePath('/cookie-policy') },
        { label: t('footer.links.gdpr'), to: localePath('/gdpr') },
        { label: t('footer.links.deleteAccount'), to: localePath('/delete-account') },
      ],
    },
  ];

  const linkClass = 'text-gray-400 hover:text-white transition-colors text-sm';

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <Link to={localePath()} aria-label={t('common.brand')} className="inline-block mb-4">
              <img src={logoImage} alt="" className="h-8 w-auto brightness-0 invert" width={160} height={32} />
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed">{t('footer.description')}</p>
          </div>
          {columns.map(column => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                {column.title}
              </h2>
              <ul className="space-y-3">
                {column.links.map(link => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">{t('footer.copyright', { year })}</p>
          <LanguageSwitcher variant="footer" />
        </div>
      </div>
    </footer>
  );
};
