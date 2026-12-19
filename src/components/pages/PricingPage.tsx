import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Check, Minus, Puzzle } from 'lucide-react';
import { PageTemplate } from '../layout/PageTemplate';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useLang, useLocalePath } from '../../i18n/locale';
import { ADDONS, CURRENCY, FEATURE_GROUPS, PLANS, type Cell, type PlanId } from '../../content/pricing';

interface Scenario {
  title: string;
  lines: string[];
  total: string;
}

// Internal draft of the subscription model. Unlinked and noindex; the
// ribbon and the "still to decide" box make the status obvious to anyone
// who gets the link.
export const PricingPage: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();
  const localePath = useLocalePath();
  usePageMeta({ title: t('meta.pricing.title'), description: t('meta.pricing.description'), noindex: true });

  const money = new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0,
  });
  const principles = t('pricing.principles', { returnObjects: true }) as string[];
  const scenarios = t('pricing.scenarios.items', { returnObjects: true }) as Scenario[];
  const openItems = t('pricing.open.items', { returnObjects: true }) as string[];
  const planName = (id: PlanId) => t(`pricing.plans.${id}.name`);

  const cell = (value: Cell) => {
    if (value === true) {
      return (
        <span className="inline-flex items-center justify-center" title={t('pricing.comparison.included')}>
          <Check className="h-5 w-5 text-green-600" aria-hidden="true" />
          <span className="sr-only">{t('pricing.comparison.included')}</span>
        </span>
      );
    }
    if (value === 'addon') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 bg-amber-50 rounded px-1.5 py-0.5">
          <Puzzle className="h-3.5 w-3.5" aria-hidden="true" />
          {t('pricing.comparison.addon')}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center text-gray-300">
        <Minus className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">{t('pricing.comparison.notIncluded')}</span>
      </span>
    );
  };

  return (
    <PageTemplate className="bg-white">
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-amber-900">
          <span className="inline-flex w-fit rounded-full bg-amber-500 text-white px-3 py-0.5 text-xs font-bold uppercase tracking-wide">
            {t('pricing.draftBadge')}
          </span>
          <span>{t('pricing.draftNote')}</span>
        </div>
      </div>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-5">
              {t('pricing.headline')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">{t('pricing.subheadline')}</p>
            <ul className="flex flex-wrap gap-2">
              {principles.map(item => (
                <li key={item} className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-900 px-3 py-1 text-sm font-medium">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3 items-stretch">
            {PLANS.map((plan, index) => {
              const highlights = t(`pricing.highlights.${plan.id}`, { returnObjects: true }) as string[];
              const previous = index > 0 ? PLANS[index - 1].id : null;
              return (
                <article
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border bg-white p-7 ${
                    plan.highlighted ? 'border-blue-600 shadow-lg ring-1 ring-blue-600' : 'border-gray-300'
                  }`}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-6 rounded-full bg-blue-600 px-3 py-0.5 text-xs font-semibold text-white">
                      {t('pricing.recommended')}
                    </span>
                  )}
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{planName(plan.id)}</p>
                  <h2 className="mt-1 text-2xl font-bold text-gray-900">{t(`pricing.plans.${plan.id}.headline`)}</h2>
                  <p className="text-gray-600">{t(`pricing.plans.${plan.id}.tagline`)}</p>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">{money.format(plan.monthlyPrice)}</span>
                    <span className="text-gray-600">{t('pricing.perMonth')}</span>
                  </p>
                  <p className="mt-4 text-gray-700 leading-relaxed">{t(`pricing.plans.${plan.id}.description`)}</p>
                  <p className="mt-2 text-sm text-gray-500">{t(`pricing.plans.${plan.id}.audience`)}</p>
                  <ul className="mt-6 space-y-2 flex-1">
                    {previous && (
                      <li className="text-sm font-semibold text-gray-900">
                        {t('pricing.includesPrevious', { plan: planName(previous) })}
                      </li>
                    )}
                    {highlights.map(item => (
                      <li key={item} className="flex items-start gap-2 text-gray-800">
                        <Check className="h-5 w-5 flex-shrink-0 text-green-600 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-gray-600">
            {t('pricing.taxNote')} {t('pricing.billingNote')}
          </p>
        </div>
      </section>

      <section className="py-14 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">{t('pricing.addons.headline')}</h2>
          <p className="text-gray-700 max-w-3xl mb-8">{t('pricing.addons.intro')}</p>
          <div className="grid gap-5 md:grid-cols-3">
            {ADDONS.map(addon => {
              const includedIn = PLANS.filter(p => !addon.availableOn.includes(p.id)).map(p => planName(p.id));
              return (
                <div key={addon.id} className="rounded-2xl border border-gray-300 bg-white p-6">
                  <h3 className="text-lg font-bold text-gray-900">{t(`pricing.addons.names.${addon.id}`)}</h3>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">+{money.format(addon.monthlyPrice)}</span>
                    <span className="text-gray-600">{t('pricing.perMonth')}</span>
                  </p>
                  <dl className="mt-4 space-y-1 text-sm text-gray-700">
                    <div className="flex gap-2">
                      <dt className="text-gray-500">{t('pricing.addons.availableOn')}:</dt>
                      <dd>{addon.availableOn.map(planName).join(', ')}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-gray-500">{t('pricing.addons.includedIn')}:</dt>
                      <dd>{includedIn.join(', ')}</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">{t('pricing.comparison.headline')}</h2>
          {/* `relative` keeps the sr-only (absolutely positioned) cell labels inside
              this scroll container; otherwise they escape it and widen the page. */}
          <div className="relative w-full max-w-full overflow-x-auto rounded-lg border border-gray-200 sm:border-0">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th scope="col" className="py-3 pr-4 text-left font-semibold text-gray-900">
                    {t('pricing.comparison.feature')}
                  </th>
                  {PLANS.map(plan => (
                    <th key={plan.id} scope="col" className="py-3 px-3 text-center font-semibold text-gray-900">
                      {planName(plan.id)}
                      <span className="block text-xs font-normal text-gray-500">{money.format(plan.monthlyPrice)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {FEATURE_GROUPS.map(group => (
                <tbody key={group.id}>
                  <tr>
                    <th
                      scope="rowgroup"
                      colSpan={PLANS.length + 1}
                      className="pt-6 pb-2 text-left text-xs font-semibold uppercase tracking-wide text-blue-700"
                    >
                      {t(`pricing.groups.${group.id}`)}
                    </th>
                  </tr>
                  {group.rows.map(row => (
                    <tr key={row.id} className="border-b border-gray-200">
                      <th scope="row" className="py-2.5 pr-4 text-left font-normal text-gray-800">
                        {t(`pricing.features.${row.id}`)}
                      </th>
                      {PLANS.map(plan => (
                        <td key={plan.id} className="py-2.5 px-3 text-center">
                          {cell(row.cells[plan.id])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('pricing.scenarios.headline')}</h2>
            <div className="space-y-4">
              {scenarios.map(scenario => (
                <div key={scenario.title} className="rounded-xl border border-gray-300 bg-white p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{scenario.title}</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {scenario.lines.map(line => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-2 font-semibold text-gray-900">{scenario.total}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('pricing.open.headline')}</h2>
            <ul className="space-y-3">
              {openItems.map(item => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                  <span aria-hidden="true" className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-700">
          <p>{t('pricing.cta')}</p>
          <Link to={localePath('/contact?topic=pricing')} className="mt-3 inline-block font-semibold text-blue-700 underline underline-offset-2">
            {t('nav.contact')}
          </Link>
        </div>
      </section>
    </PageTemplate>
  );
};
