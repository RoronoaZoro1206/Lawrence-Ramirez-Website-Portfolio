import { profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer container">
      <p className="footer-brand">
        <strong>{profile.name}</strong>
        <span> — Full-Stack Software Engineer &amp; AI Systems Developer</span>
      </p>
      <p className="footer-tagline">
        <span>REACT 19 · TYPESCRIPT · CEBU, PHILIPPINES</span>
      </p>
    </footer>
  );
}
