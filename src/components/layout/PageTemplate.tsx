import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { BackToTop } from '../utils/BackToTop';

interface PageTemplateProps {
  children: React.ReactNode;
  className?: string;
}

// Shared chrome for every page: fixed header (hence the top padding), main
// landmark with the skip-link target, footer.
export const PageTemplate: React.FC<PageTemplateProps> = ({ children, className = '' }) => (
  <div className="min-h-screen bg-white flex flex-col">
    <Header />
    <main id="inhalt" className={`pt-16 flex-1 ${className}`}>
      {children}
    </main>
    <Footer />
    <BackToTop />
  </div>
);
