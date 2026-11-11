import { useState } from 'react';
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
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectSkill = (skill: string) => {
    setSearchQuery(skill);
    const portfolioEl = document.getElementById('portfolio') ?? document.getElementById('work');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top">
      <ScrollProgress />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />
        <Experience onSkillClick={handleSelectSkill} />
        <About onSkillClick={handleSelectSkill} />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
