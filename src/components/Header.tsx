import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { Icon } from './Icon';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<'home' | 'work' | 'about' | 'contact'>('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const contactEl = document.getElementById('contact');
      const aboutEl = document.getElementById('about');
      const workEl = document.getElementById('work');

      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (scrollY + windowHeight >= fullHeight - 120) {
        setActiveSection('contact');
        return;
      }

      if (contactEl && scrollY >= contactEl.offsetTop - 260) {
        setActiveSection('contact');
      } else if (aboutEl && scrollY >= aboutEl.offsetTop - 260) {
        setActiveSection('about');
      } else if (workEl && scrollY >= workEl.offsetTop - 260) {
        setActiveSection('work');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="site-header container">
      <a className="wordmark" href="#home" aria-label={`${profile.name} — back to introduction`}>
        <span className="brand-symbol">
          <Icon name="code" />
        </span>
        {profile.name}
        <span className="brand-period">.</span>
      </a>
      <div className="header-nav-group">
        <nav aria-label="Main navigation">
          <a href="#work" className={activeSection === 'work' ? 'is-active' : ''}>
            Work
          </a>
          <a href="#about" className={activeSection === 'about' ? 'is-active' : ''}>
            About
          </a>
          <a
            className={`nav-contact ${activeSection === 'contact' ? 'is-active' : ''}`}
            href="#contact"
          >
            Let’s talk <Icon name="arrow-up-right" />
          </a>
        </nav>
        <motion.button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06, y: -1 }}
          whileTap={
            shouldReduceMotion ? undefined : { scale: 0.92, rotate: theme === 'dark' ? 180 : -180 }
          }
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </motion.button>
      </div>
    </header>
  );
}
