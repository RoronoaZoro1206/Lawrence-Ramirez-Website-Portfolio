import { profile } from '../data/portfolio';
import { useTheme } from '../lib/theme';
import { Icon } from './Icon';

export function Header() {
  const { theme, toggleTheme } = useTheme();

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
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">
            Let’s talk <Icon name="arrow-up-right" />
          </a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </div>
    </header>
  );
}
