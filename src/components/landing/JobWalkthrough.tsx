import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { findScreenshot, type Screenshot } from '../../content/screenshots';
import { useLang } from '../../i18n/locale';
import { ProductImage } from './ProductImage';
import { Lightbox } from './Lightbox';

interface Step {
  title: string;
  text: string;
  alt: string;
}

const STEP_SHOTS: { key: string; surface: 'web' | 'mobile' }[] = [
  { key: 'walk-plan', surface: 'web' },
  { key: 'walk-mobile', surface: 'mobile' },
  { key: 'walk-report', surface: 'web' },
];

// One fictional job followed through planning, on-site work and proof.
export const JobWalkthrough: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();
  const steps = t('walkthrough.steps', { returnObjects: true }) as Step[];
  const [enlarged, setEnlarged] = useState<{ shot: Screenshot; alt: string } | null>(null);

  return (
    <section id="so-funktionierts" className="scroll-mt-20 py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 mb-3">
            {t('walkthrough.eyebrow')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('walkthrough.headline')}</h2>
          <p className="text-lg text-gray-700">{t('walkthrough.intro')}</p>
          <p className="mt-2 text-sm text-gray-500">{t('common.exampleNote')}</p>
        </div>

        <ol className="space-y-10">
          {steps.map((step, index) => {
            const { key, surface } = STEP_SHOTS[index];
            const shot = findScreenshot(key, lang);
            return (
              <li
                key={step.title}
                className={`rounded-2xl border border-gray-300 bg-white p-6 sm:p-8 ${
                  shot ? 'grid gap-8 lg:grid-cols-2 items-center' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                      {index + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{step.text}</p>
                  {index === 1 && (
                    <p className="mt-4 rounded-lg bg-blue-50 border border-blue-100 px-4 py-3 text-sm text-blue-900">
                      {t('walkthrough.offlineNote')}
                    </p>
                  )}
                </div>
                {shot && (
                  <ProductImage
                    shot={shot}
                    alt={step.alt}
                    surface={surface}
                    onEnlarge={s => setEnlarged({ shot: s, alt: step.alt })}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <Lightbox src={enlarged?.shot.src ?? null} alt={enlarged?.alt ?? ''} onClose={() => setEnlarged(null)} />
    </section>
  );
};
