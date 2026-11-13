import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollProgress } from './components/ScrollProgress';
import {
  getTabDocumentTitle,
  getTabHref,
  isInPageAnchorHash,
  resolveTabFromLocation,
  type TabId,
} from './lib/router';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() => resolveTabFromLocation());
  const [searchQuery, setSearchQuery] = useState('');
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const syncFromLocation = () => {
      // In-page anchors (e.g. #main) are not tab routes and must not reset the active tab.
      if (isInPageAnchorHash(window.location.hash)) return;
      const nextTab = resolveTabFromLocation();
      setActiveTab(nextTab);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    document.title = getTabDocumentTitle(activeTab);
  }, [activeTab]);

  const handleSelectTab = useCallback((nextTab: TabId) => {
    const targetHash = getTabHref(nextTab);
    if (typeof window !== 'undefined') {
      if (window.location.hash !== targetHash) {
        window.history.pushState({ tab: nextTab }, '', targetHash);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    setActiveTab(nextTab);
  }, []);

  // Move focus to the current tab page without rewriting the tab hash in the URL.
  const handleSkipToContent = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    mainRef.current?.focus();
  }, []);

  const handleSelectSkill = useCallback(
    (skill: string) => {
      setSearchQuery(skill);
      handleSelectTab('portfolio');
    },
    [handleSelectTab],
  );

  return (
    <div id="top" className="app-shell">
      <ScrollProgress />
      <a className="skip-link" href="#main" onClick={handleSkipToContent}>
        Skip to content
      </a>
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />
      <main id="main" ref={mainRef} tabIndex={-1} className="page-main">
        <ErrorBoundary resetKey={activeTab}>
          {activeTab === 'home' && <Hero onNavigate={handleSelectTab} />}
          {activeTab === 'portfolio' && (
            <Work searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />
          )}
          {activeTab === 'experience' && <Experience onSkillClick={handleSelectSkill} />}
          {activeTab === 'skills' && <About onSkillClick={handleSelectSkill} />}
          {activeTab === 'education' && <Education />}
          {activeTab === 'contacts' && <Contact />}
        </ErrorBoundary>
        {/* Inside <main> so the fixed button belongs to a landmark when it is visible. */}
        <BackToTop activeTab={activeTab} />
      </main>
      <Footer />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
