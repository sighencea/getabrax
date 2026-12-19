import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useWaitlist } from '../context/WaitlistContext';
import { findScreenshot } from '../../content/screenshots';
import { useLang, useLocalePath } from '../../i18n/locale';
import { ProductImage } from './ProductImage';

export const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();
  const localePath = useLocalePath();
  const { openWaitlist } = useWaitlist();
  const shot = findScreenshot('hero', lang) ?? findScreenshot('dashboard', lang);

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={shot ? 'grid lg:grid-cols-2 gap-10 lg:gap-14 items-center' : 'max-w-3xl'}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 mb-4">
              {t('hero.eyebrow')}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-6 hyphens-auto">
              {t('hero.headline')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8">
              {t('hero.subheading')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
              <button
                type="button"
                onClick={openWaitlist}
                className="inline-flex justify-center items-center px-6 py-3.5 rounded-lg text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
              >
                {t('cta.primary')}
              </button>
              <Link
                to={localePath('/#funktionen')}
                className="inline-flex justify-center items-center px-6 py-3.5 rounded-lg text-base font-semibold text-blue-700 bg-white border border-gray-300 hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                {t('cta.secondaryShowcase')}
              </Link>
            </div>
            <p className="text-sm text-gray-600">{t('hero.note')}</p>
          </div>
          {shot && (
            <ProductImage shot={shot} alt={t('hero.imageAlt')} surface="web" priority />
          )}
        </div>
      </div>
    </section>
  );
};
