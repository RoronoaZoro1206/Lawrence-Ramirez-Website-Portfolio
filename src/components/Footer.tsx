import { profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer container">
      <p>
        {profile.name}
        <span> / Personal portfolio</span>
      </p>
      <p className="footer-tagline">
        <span>Designed & Engineered with React 19 • Cebu, Philippines</span>
      </p>
    </footer>
  );
}
