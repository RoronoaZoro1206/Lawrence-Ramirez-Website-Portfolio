import { profile } from '../data/portfolio';
import { Icon } from './Icon';

export function Header() {
  return (
    <header className="site-header container">
      <a className="wordmark" href="#home" aria-label={`${profile.name} — back to introduction`}>
        <span className="brand-symbol">
          <Icon name="code" />
        </span>
        {profile.name}
        <span className="brand-period">.</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a className="nav-contact" href="#contact">
          Let’s talk <Icon name="arrow-up-right" />
        </a>
      </nav>
    </header>
  );
}
