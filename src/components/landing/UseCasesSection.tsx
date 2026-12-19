import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Snowflake, KeyRound, Trash2, QrCode } from 'lucide-react';
import { findViewById, viewPath } from '../../content/showcase';
import { useLang, useLocalePath } from '../../i18n/locale';

interface UseCase {
  title: string;
  text: string;
  link: string;
}

const CASES = [
  { viewId: 'winter', Icon: Snowflake },
  { viewId: 'keys', Icon: KeyRound },
  { viewId: 'waste', Icon: Trash2 },
  { viewId: 'fault', Icon: QrCode },
];

// Distinctive workflows, each linking to its showcase view (a stable URL
// the founder can reuse in posts and conversations).
export const UseCasesSection: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();
  const localePath = useLocalePath();
  const items = t('useCases.items', { returnObjects: true }) as UseCase[];
  const also = t('useCases.also', { returnObjects: true }) as string[];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 mb-3">
            {t('useCases.eyebrow')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{t('useCases.headline')}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CASES.map(({ viewId, Icon }, index) => {
            const item = items[index];
            const view = findViewById(viewId);
            return (
              <Link
                key={viewId}
                to={localePath(viewPath(view, lang))}
                className="group rounded-2xl border border-gray-300 p-6 hover:border-blue-400 hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Icon className="h-7 w-7 text-blue-600 mb-4" aria-hidden="true" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-700 mb-4">{item.text}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 group-hover:gap-2 transition-all">
                  {item.link}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">
            {t('useCases.alsoTitle')}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {also.map(label => (
              <li key={label} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800">
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
