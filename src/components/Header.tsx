import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { Icon } from './Icon';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<'home' | 'work' | 'about' | 'contact'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner container">
        <div className="brand-group">
          <a
            className="wordmark"
            href="#home"
            aria-label={`${profile.name} — back to introduction`}
            onClick={handleNavClick}
          >
            {profile.name}
            <span className="brand-period">.</span>
          </a>
          <span className="brand-meta" aria-hidden="true">
            FULL-STACK &amp; AI SYSTEMS
          </span>
        </div>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={mobileMenuOpen ? 'is-open' : ''}
        >
          <a
            href="#work"
            className={activeSection === 'work' ? 'is-active' : ''}
            onClick={handleNavClick}
          >
            Work
          </a>
          <a
            href="#about"
            className={activeSection === 'about' ? 'is-active' : ''}
            onClick={handleNavClick}
          >
            About
          </a>
          <a
            className={`nav-contact ${activeSection === 'contact' ? 'is-active' : ''}`}
            href="#contact"
            onClick={handleNavClick}
          >
            Let’s talk <Icon name="arrow-up-right" size={14} />
          </a>
        </nav>

        <div className="header-nav-group">
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <Icon name={mobileMenuOpen ? 'x' : 'menu'} size={16} />
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
        </div>
      </div>
    </header>
  );
}
