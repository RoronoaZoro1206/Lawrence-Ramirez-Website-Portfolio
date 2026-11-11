import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { Icon } from './Icon';

type SectionId = 'home' | 'portfolio' | 'experience' | 'skills' | 'education' | 'contacts';

const NAV_ITEMS: { id: SectionId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contacts', label: 'Contacts', href: '#contacts' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const contactsEl = document.getElementById('contacts');
      const educationEl = document.getElementById('education');
      const skillsEl = document.getElementById('skills');
      const experienceEl = document.getElementById('experience');
      const portfolioEl = document.getElementById('portfolio');

      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (scrollY + windowHeight >= fullHeight - 120) {
        setActiveSection('contacts');
        return;
      }

      if (contactsEl && scrollY >= contactsEl.offsetTop - 260) {
        setActiveSection('contacts');
      } else if (educationEl && scrollY >= educationEl.offsetTop - 260) {
        setActiveSection('education');
      } else if (skillsEl && scrollY >= skillsEl.offsetTop - 260) {
        setActiveSection('skills');
      } else if (experienceEl && scrollY >= experienceEl.offsetTop - 260) {
        setActiveSection('experience');
      } else if (portfolioEl && scrollY >= portfolioEl.offsetTop - 260) {
        setActiveSection('portfolio');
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
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const isContacts = item.id === 'contacts';
            return (
              <a
                key={item.id}
                href={item.href}
                className={`${isContacts ? 'nav-contact ' : ''}${isActive ? 'is-active' : ''}`.trim()}
                aria-current={isActive ? 'location' : undefined}
                onClick={handleNavClick}
              >
                {item.label}
                {isContacts && <Icon name="arrow-up-right" size={14} />}
              </a>
            );
          })}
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
