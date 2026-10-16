import { profile } from '../data/portfolio';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="site-footer container">
      <p>
        {profile.name}
        <span> / Personal portfolio</span>
      </p>
      <a href="#home">
        Back to top <Icon name="arrow-up" />
      </a>
    </footer>
  );
}
