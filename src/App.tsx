import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { WaitlistProvider } from './components/context/WaitlistContext';
import { WaitlistModal } from './components/waitlist/WaitlistModal';
import { LocaleLayout, RootRedirect } from './components/layout/LocaleLayout';
import { ScrollManager } from './components/utils/ScrollManager';
import { LandingPage } from './components/pages/LandingPage';
import { PricingPage } from './components/pages/PricingPage';
import { ContactPage } from './components/pages/ContactPage';
import { AboutPage } from './components/pages/AboutPage';
import { LegalPage } from './components/pages/LegalPage';

// URL scheme: every page sits under /de or /en. The bare root and old
// unprefixed paths redirect to the visitor's preferred language (see
// LocaleLayout). `:feature?` lets the home page carry a showcase view slug
// such as /de/winterdienst; static segments like /contact rank higher, so
// they never collide with it.
function App() {
  return (
    <WaitlistProvider>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/:lang" element={<LocaleLayout />}>
            <Route path=":feature?" element={<LandingPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="privacy-policy" element={<LegalPage pageKey="privacyPolicy" />} />
            <Route path="terms-of-service" element={<LegalPage pageKey="termsOfService" />} />
            <Route path="cookie-policy" element={<LegalPage pageKey="cookiePolicy" />} />
            <Route path="gdpr" element={<LegalPage pageKey="gdpr" />} />
            <Route path="delete-account" element={<LegalPage pageKey="deleteAccount" />} />
          </Route>
        </Routes>
        <WaitlistModal />
      </BrowserRouter>
    </WaitlistProvider>
  );
}

export default App;
