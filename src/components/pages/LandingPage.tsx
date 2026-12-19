import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { PageTemplate } from '../layout/PageTemplate';
import { HeroSection } from '../landing/HeroSection';
import { StorySection } from '../landing/StorySection';
import { ProductShowcase } from '../landing/ProductShowcase';
import { JobWalkthrough } from '../landing/JobWalkthrough';
import { UseCasesSection } from '../landing/UseCasesSection';
import { FaqSection } from '../landing/FaqSection';
import { ClosingCta } from '../landing/ClosingCta';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useLang } from '../../i18n/locale';
import { DEFAULT_VIEW_ID, findViewBySlug, viewPath } from '../../content/showcase';

// Home page, also served under a feature slug (/de/winterdienst) which
// preselects that showcase view and scrolls to it.
export const LandingPage: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();
  const { feature } = useParams<{ feature?: string }>();
  const { state } = useLocation();
  const view = findViewBySlug(feature);
  const keepScroll = Boolean((state as { keepScroll?: boolean } | null)?.keepScroll);

  const meta = useMemo(() => {
    if (!view) {
      return { title: t('meta.home.title'), description: t('meta.home.description') };
    }
    return {
      title: t('meta.feature.title', { view: t(`showcase.views.${view.id}.tab`) }),
      description: t(`showcase.views.${view.id}.explanation`),
      altPaths: { de: viewPath(view, 'de'), en: viewPath(view, 'en') },
    };
  }, [t, view]);
  usePageMeta(meta);

  // Direct load of a feature link, or a use-case card linking to a view:
  // bring the showcase heading into view. Tab clicks rewrite the URL with
  // keepScroll and must not move the page.
  useEffect(() => {
    if (!feature || !view || keepScroll) return;
    const timer = window.setTimeout(() => {
      document.getElementById('funktionen')?.scrollIntoView({ block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [feature, view, keepScroll]);

  if (feature && !view) {
    return <Navigate to={`/${lang}`} replace />;
  }

  return (
    <PageTemplate>
      <HeroSection />
      <StorySection />
      <ProductShowcase activeViewId={view?.id ?? DEFAULT_VIEW_ID} />
      <JobWalkthrough />
      <UseCasesSection />
      <FaqSection />
      <ClosingCta />
    </PageTemplate>
  );
};
