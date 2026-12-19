import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Check, Link2 } from 'lucide-react';
import { SHOWCASE_VIEWS, findViewById, viewPath, type ShowcaseView } from '../../content/showcase';
import { findScreenshot, type Screenshot } from '../../content/screenshots';
import { localePath, useLang } from '../../i18n/locale';
import { SITE_URL } from '../../config/site';
import { ProductImage } from './ProductImage';
import { Lightbox } from './Lightbox';

interface ProductShowcaseProps {
  // View preselected by the route (/de/winterdienst). Changing it from the
  // outside, e.g. via a use-case link, switches the active view.
  activeViewId: string;
}

const primaryViews = SHOWCASE_VIEWS.filter(v => v.primary);
const secondaryViews = SHOWCASE_VIEWS.filter(v => !v.primary);

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ activeViewId }) => {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const [active, setActive] = useState<ShowcaseView>(() => findViewById(activeViewId));
  const [enlarged, setEnlarged] = useState<Screenshot | null>(null);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    setActive(findViewById(activeViewId));
  }, [activeViewId]);

  const select = useCallback(
    (view: ShowcaseView) => {
      setActive(view);
      setCopied(false);
      // Rewrite the URL so the view is shareable, without adding history
      // entries for every tab click or moving the page.
      navigate(localePath(lang, viewPath(view, lang)), { replace: true, state: { keepScroll: true } });
    },
    [lang, navigate]
  );

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: primaryViews.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const view = primaryViews[(next + primaryViews.length) % primaryViews.length];
    select(view);
    tabRefs.current[view.id]?.focus();
  };

  const copy = t(`showcase.views.${active.id}`, { returnObjects: true }) as {
    question: string;
    explanation: string;
    caption: string;
    alt: string;
    points: string[];
  };
  const shot = findScreenshot(active.id, lang);
  const directUrl = `${SITE_URL}${localePath(lang, viewPath(active, lang))}`;
  const panelId = `showcase-panel-${active.id}`;
  const isPrimary = active.primary;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(directUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const tabClass = (selected: boolean) =>
    `whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
      selected ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-300 hover:text-blue-700'
    }`;

  return (
    <section id="funktionen" className="scroll-mt-20 py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 mb-3">
            {t('showcase.eyebrow')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('showcase.headline')}</h2>
          <p className="text-lg text-gray-700">{t('showcase.intro')}</p>
        </div>

        <div
          role="tablist"
          aria-label={t('showcase.tabsLabel')}
          className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {primaryViews.map((view, index) => {
            const selected = view.id === active.id;
            return (
              <button
                key={view.id}
                ref={el => {
                  tabRefs.current[view.id] = el;
                }}
                role="tab"
                type="button"
                id={`showcase-tab-${view.id}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected || (!isPrimary && index === 0) ? 0 : -1}
                onClick={() => select(view)}
                onKeyDown={event => onTabKeyDown(event, index)}
                className={tabClass(selected)}
              >
                {t(`showcase.views.${view.id}.tab`)}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span className="text-gray-500">{t('showcase.moreViews')}:</span>
          {secondaryViews.map(view => {
            const selected = view.id === active.id;
            return (
              <button
                key={view.id}
                type="button"
                aria-pressed={selected}
                onClick={() => select(view)}
                className={`rounded-md px-2 py-1 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  selected ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
                }`}
              >
                {t(`showcase.views.${view.id}.tab`)}
              </button>
            );
          })}
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={isPrimary ? `showcase-tab-${active.id}` : undefined}
          aria-label={isPrimary ? undefined : t(`showcase.views.${active.id}.tab`)}
          className={`mt-8 grid gap-8 lg:gap-12 items-start ${
            shot ? (active.surface === 'mobile' ? 'lg:grid-cols-[1fr_minmax(0,400px)]' : 'lg:grid-cols-[2fr_3fr]') : 'max-w-3xl'
          }`}
        >
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{copy.question}</h3>
            <p className="text-gray-700 leading-relaxed mb-6">{copy.explanation}</p>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
              {t('showcase.whatYouSee')}
            </h4>
            <ul className="space-y-2 mb-6">
              {copy.points.map(point => (
                <li key={point} className="flex items-start gap-2 text-gray-800">
                  <Check className="h-5 w-5 flex-shrink-0 text-blue-600 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {!shot && <p className="text-sm text-gray-500 mb-6">{t('common.imagePending')}</p>}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <a href={directUrl} className="text-blue-700 underline underline-offset-2 hover:text-blue-900">
                {t('showcase.shareLink')}
              </a>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-2.5 py-1 text-gray-700 hover:border-blue-300 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
                {copied ? t('showcase.linkCopied') : 'URL'}
              </button>
            </div>
          </div>
          {shot && (
            <ProductImage
              shot={shot}
              alt={copy.alt}
              caption={copy.caption}
              surface={active.surface}
              onEnlarge={setEnlarged}
            />
          )}
        </div>
      </div>

      <Lightbox
        src={enlarged?.src ?? null}
        alt={copy.alt}
        caption={copy.caption}
        onClose={() => setEnlarged(null)}
      />
    </section>
  );
};
