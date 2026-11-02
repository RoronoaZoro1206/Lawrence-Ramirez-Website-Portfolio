import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ScrollProgress } from './components/ScrollProgress';
import { StorylineRail } from './components/StorylineRail';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectSkill = (skill: string) => {
    setSearchQuery(skill);
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home">
      <ScrollProgress />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <TechMarquee />
        <Work searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />
        <About onSkillClick={handleSelectSkill} />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <StorylineRail />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
