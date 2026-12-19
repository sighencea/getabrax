import React, { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useWaitlist } from '../context/WaitlistContext';
import { useLocalePath } from '../../i18n/locale';
import { APP_SIGN_IN_URL } from '../../config/site';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { LanguageSwitcher } from './LanguageSwitcher';
import logoImage from '../../assets/images/logo/Abrax_logo_horizontal_alternative_dark.png';

export const HEADER_HEIGHT_CLASS = 'h-16';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const localePath = useLocalePath();
  const { openWaitlist } = useWaitlist();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useBodyScrollLock(menuOpen);

  // Close the mobile menu after any navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const links = [
    { to: localePath('/#funktionen'), label: t('nav.features') },
    { to: localePath('/#so-funktionierts'), label: t('nav.howItWorks') },
    { to: localePath('/#faq'), label: t('nav.faq') },
    { to: localePath('/contact'), label: t('nav.contact') },
  ];

  const linkClass =
    'px-3 py-2 text-sm font-medium rounded-md text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors';

  // No backdrop-filter on the header: it would become the containing block
  // of the fixed mobile menu panel and clip the panel to the header height.
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:rounded-md focus:shadow"
      >
        {t('common.skipToContent')}
      </a>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center ${HEADER_HEIGHT_CLASS}`}>
        <Link to={localePath()} className="flex-shrink-0" aria-label={t('common.brand')}>
          <img src={logoImage} alt="" className="h-8 w-auto" width={160} height={32} />
        </Link>

        <nav aria-label={t('nav.mainNavigation')} className="hidden lg:flex items-center ml-10 gap-1">
          {links.map(link => (
            <Link key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher />
          <a
            href={APP_SIGN_IN_URL}
            className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors"
          >
            {t('cta.signIn')}
          </a>
          <button
            type="button"
            onClick={openWaitlist}
            className="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            {t('cta.primaryShort')}
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-700 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span className="sr-only">{menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}</span>
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id={menuId}
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white border-t border-gray-200 flex flex-col overflow-y-auto"
        >
          <nav aria-label={t('nav.mainNavigation')} className="flex-1 px-4 py-4 space-y-1">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-lg font-medium rounded-lg text-gray-800 hover:text-blue-700 hover:bg-gray-50"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={APP_SIGN_IN_URL}
              className="block px-4 py-3 text-lg font-medium rounded-lg text-gray-800 hover:text-blue-700 hover:bg-gray-50"
            >
              {t('cta.signIn')}
            </a>
          </nav>
          <div className="p-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openWaitlist();
              }}
              className="w-full px-6 py-3 text-base font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              {t('cta.primary')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
