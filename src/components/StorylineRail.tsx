import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { projects } from '../data/portfolio';

interface StoryChapter {
  id: string;
  number: string;
  title: string;
  tagline: string;
}

const CHAPTERS: StoryChapter[] = [
  { id: 'hero', number: '01', title: 'Inception', tagline: 'Full-Stack & Edge AI' },
  { id: 'disciplines', number: '02', title: 'Disciplines', tagline: 'Active Capabilities' },
  { id: 'work', number: '03', title: 'Systems', tagline: `${projects.length} Repositories` },
  { id: 'about', number: '04', title: 'Craft', tagline: 'Principles & Toolkit' },
  { id: 'contact', number: '05', title: 'Dispatch', tagline: 'Direct Inquiry' },
];

/**
 * Scroll-triggered storytelling HUD rail.
 * Anchors the page into a narrative engineering journey across 5 chapters.
 * Suppressed gracefully on compact viewports to maintain 0-overflow standards.
 */
export function StorylineRail() {
  const shouldReduceMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveChapter(CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChapterClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <nav className="storyline-rail" aria-label="Engineering journey chapters">
      <div className="storyline-track">
        <div className="storyline-header">
          <span className="storyline-indicator-beacon" aria-hidden="true" />
          <span className="storyline-rail-title">CHRONICLE</span>
        </div>
        <ul className="storyline-list">
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <li key={ch.id} className={`storyline-item ${isActive ? 'is-active' : ''}`}>
                <a
                  href={`#${ch.id}`}
                  onClick={(e) => handleChapterClick(e, ch.id)}
                  className="storyline-link"
                  aria-current={isActive ? 'step' : undefined}
                  title={`${ch.number} — ${ch.title}: ${ch.tagline}`}
                >
                  <span className="storyline-node" aria-hidden="true">
                    <span className="storyline-node-dot" />
                  </span>
                  <span className="storyline-content">
                    <span className="storyline-chapter-num">{ch.number}</span>
                    <span className="storyline-chapter-name">{ch.title}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
