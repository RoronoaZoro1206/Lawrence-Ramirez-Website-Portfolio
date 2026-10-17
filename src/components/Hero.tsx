import { profile } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import { Icon } from './Icon';

function HeroArtwork() {
  return (
    <div className="hero-portrait-container" aria-label="Portrait of Lawrence Ramirez">
      <div className="portrait-glow-halo" aria-hidden="true" />
      <div className="hero-portrait-card">
        <div className="portrait-image-wrapper">
          <img
            src="/lawrence-profile.png"
            alt="Lawrence Ramirez — Full-Stack & AI Systems Software Engineer"
            className="portrait-image"
            width="460"
            height="460"
            loading="eager"
          />
        </div>
        <div className="portrait-badge badge-status">
          <span className="status-pulse" aria-hidden="true" />
          <span>Available for opportunities</span>
        </div>
        <div className="portrait-badge badge-tech" aria-hidden="true">
          <Icon name="code" />
          <span>Full-Stack & Edge AI</span>
        </div>
        <div className="portrait-stat-card" aria-hidden="true">
          <span className="stat-number">6+</span>
          <div className="stat-text">
            <strong>Engineered Systems</strong>
            <span>Production & Research</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const githubUrl = safeWebUrl(profile.socialLinks[0]?.url);

  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="tiny-square" /> A PERSONAL PROGRAMMING PORTFOLIO
        </p>
        <h1 id="hero-heading">
          Code.
          <br />
          Craft.
          <br />
          <span className="accent-word">
            Curiosity
            <Icon name="asterisk" />.
          </span>
        </h1>
        <p className="hero-focus">{profile.focus}</p>
        <p className="hero-description">{profile.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <Icon name="arrow-down" />
          </a>
          <a className="text-link" href="#about">
            A little about me <Icon name="arrow-up-right" />
          </a>
          {githubUrl && (
            <a
              className="text-link hero-github-link"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lawrence Ramirez on GitHub"
            >
              <Icon name="github" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
      <HeroArtwork />
      <div className="hero-bottom">
        <span>THOUGHTFUL ARCHITECTURE • INTENTIONAL EXECUTION • 6 REPOSITORIES</span>
        <a href="#work">
          SEE ALL WORK <Icon name="arrow-down" />
        </a>
      </div>
    </section>
  );
}
