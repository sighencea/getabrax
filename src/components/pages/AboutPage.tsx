import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTemplate } from '../layout/PageTemplate';
import { ClosingCta } from '../landing/ClosingCta';
import { usePageMeta } from '../../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const paragraphs = t('story.paragraphs', { returnObjects: true }) as string[];
  usePageMeta({ title: t('meta.about.title'), description: t('meta.about.description') });

  return (
    <PageTemplate>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('about.title')}</h1>
        <p className="text-xl text-gray-700 leading-relaxed mb-10">{t('about.lead')}</p>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('about.whyTitle')}</h2>
        <div className="space-y-4 text-gray-700 leading-relaxed mb-4">
          {paragraphs.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="text-sm font-medium text-gray-500 mb-10">{t('story.signature')}</p>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('about.whoTitle')}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">{t('about.who')}</p>
        <p className="text-sm font-medium text-gray-500 mb-10">{t('about.whoSignature')}</p>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('about.statusTitle')}</h2>
        <p className="text-gray-700 leading-relaxed">{t('about.status')}</p>
      </article>
      <ClosingCta />
    </PageTemplate>
  );
};
