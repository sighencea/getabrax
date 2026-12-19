import React from 'react';
import { useTranslation } from 'react-i18next';

// The situation the buyer recognises, then the founder's origin story.
export const StorySection: React.FC = () => {
  const { t } = useTranslation();
  const paragraphs = t('story.paragraphs', { returnObjects: true }) as string[];

  return (
    <section className="py-16 sm:py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-8">{t('story.headline')}</h2>
        <div className="space-y-5 text-lg text-gray-200 leading-relaxed">
          {paragraphs.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-8 text-sm font-medium text-gray-400">{t('story.signature')}</p>
      </div>
    </section>
  );
};
