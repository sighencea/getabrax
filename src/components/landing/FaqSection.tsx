import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

// Native disclosure elements: keyboard and screen-reader behaviour for free,
// and the answers stay readable if JavaScript or animation fails.
export const FaqSection: React.FC = () => {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">{t('faq.headline')}</h2>
        <div className="divide-y divide-gray-300 rounded-2xl border border-gray-300 bg-white">
          {items.map(item => (
            <details key={item.q} className="group px-5 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-gray-900 [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                {item.q}
                <ChevronDown
                  className="h-5 w-5 flex-shrink-0 text-gray-500 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 text-gray-700 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
