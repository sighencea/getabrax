import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useWaitlist } from '../context/WaitlistContext';
import { useLocalePath } from '../../i18n/locale';

export const ClosingCta: React.FC = () => {
  const { t } = useTranslation();
  const localePath = useLocalePath();
  const { openWaitlist } = useWaitlist();

  return (
    <section className="py-16 sm:py-20 bg-blue-700 text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t('closing.headline')}</h2>
        <p className="text-lg text-blue-100 leading-relaxed mb-8">{t('closing.text')}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={openWaitlist}
            className="inline-flex justify-center items-center px-6 py-3.5 rounded-lg text-base font-semibold text-blue-700 bg-white hover:bg-blue-50 transition-colors"
          >
            {t('cta.primary')}
          </button>
          <Link
            to={localePath('/contact?topic=demo')}
            className="inline-flex justify-center items-center px-6 py-3.5 rounded-lg text-base font-semibold text-white border border-blue-300 hover:bg-blue-600 transition-colors"
          >
            {t('cta.demo')}
          </Link>
        </div>
      </div>
    </section>
  );
};
