import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scroll behaviour per navigation:
// - a hash (#faq) scrolls to that element; sections carry scroll-margin so
//   the fixed header does not cover the heading,
// - `state.keepScroll` leaves the position alone (showcase tab changes
//   rewrite the URL without moving the page),
// - anything else starts the new page at the top.
export const ScrollManager = () => {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Give the page a tick to render before looking the target up.
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return () => window.clearTimeout(timer);
    }
    if ((state as { keepScroll?: boolean } | null)?.keepScroll) return;
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash, state]);

  return null;
};
