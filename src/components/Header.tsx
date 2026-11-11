import { type MouseEvent, useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { TAB_ITEMS, type TabId } from '../lib/router';
import { useTheme } from '../lib/theme';
import { Icon } from './Icon';

export function Header({
  activeTab = 'home',
  onSelectTab,
}: {
  activeTab?: TabId;
  onSelectTab?: (tab: TabId) => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const handleTabClick = (e: MouseEvent<HTMLAnchorElement>, tab: TabId) => {
    if (onSelectTab && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onSelectTab(tab);
    }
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
            onClick={(e) => handleTabClick(e, 'home')}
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
          {TAB_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const isContacts = item.id === 'contacts';
            return (
              <a
                key={item.id}
                href={item.href}
                className={`${isContacts ? 'nav-contact ' : ''}${isActive ? 'is-active' : ''}`.trim()}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleTabClick(e, item.id)}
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
