import type { MouseEvent } from 'react';
import { profile, projects } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import type { TabId } from '../lib/router';
import { Icon } from './Icon';
import { HeroReveal } from './Reveal';

function HeroPortrait() {
  return (
    <figure
      className="hero-portrait-stage"
      aria-label="Portrait and engineering specification of Lawrence Ramirez"
    >
      <HeroReveal delay={0.1}>
        <div className="hero-portrait-card">
          <div className="portrait-frame-header" aria-hidden="true">
            <span className="portrait-frame-id">FIG. 01 // ENGINEER PROFILE</span>
            <span className="portrait-frame-loc">CEBU, PH</span>
          </div>

          <div className="portrait-image-wrapper">
            <picture>
              <source
                srcSet="/lawrence-profile-460.webp 460w, /lawrence-profile-920.webp 920w"
                sizes="(max-width: 768px) 90vw, 420px"
                type="image/webp"
              />
              <img
                src="/lawrence-profile.png"
                alt="Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer"
                className="portrait-image"
                width="460"
                height="460"
                loading="eager"
                fetchPriority="high"
              />
            </picture>
          </div>

          <figcaption className="portrait-spec-footer">
            <div className="portrait-spec-cell">
              <span className="spec-label">SYSTEMS</span>
              <strong className="spec-value">{projects.length} Engineered Systems</strong>
            </div>
            <div className="portrait-spec-cell">
              <span className="spec-label">STANDARDS</span>
              <strong className="spec-value">WCAG 2.1 AA · OWASP</strong>
            </div>
          </figcaption>
        </div>
      </HeroReveal>
    </figure>
  );
}

export function Hero({
  onNavigate,
}: {
  onNavigate?: (tab: TabId) => void;
} = {}) {
  const githubUrl = safeWebUrl(profile.socialLinks[0]?.url);

  const handleTabLinkClick = (e: MouseEvent<HTMLAnchorElement>, tab: TabId) => {
    if (onNavigate && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(tab);
    }
  };

  return (
    <section id="home" className="hero container" aria-labelledby="hero-heading">
      <span id="hero" className="section-anchor" aria-hidden="true" />
      <div className="hero-copy">
        <HeroReveal delay={0}>
          <p className="eyebrow">
            <span className="section-number">00</span> / LAWRENCE RAMIREZ · SOFTWARE PORTFOLIO
          </p>
        </HeroReveal>
        <HeroReveal delay={0.04}>
          <h1 id="hero-heading">
            Code. Craft. <span className="accent-word">Curiosity.</span>
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.08}>
          <p className="hero-focus">{profile.focus}</p>
          <p className="hero-description">{profile.introduction}</p>
        </HeroReveal>

        <HeroReveal delay={0.12}>
          <dl className="hero-meta-grid">
            <div className="hero-meta-item">
              <dt>LOCATION</dt>
              <dd>Cebu, Philippines</dd>
            </div>
            <div className="hero-meta-item">
              <dt>CORE ARCHITECTURE</dt>
              <dd>TypeScript · Python · C# · PostgreSQL</dd>
            </div>
            <div className="hero-meta-item">
              <dt>STATUS</dt>
              <dd className="hero-status-value">
                <span className="status-dot" aria-hidden="true" />
                Open to internships &amp; junior roles
              </dd>
            </div>
          </dl>
        </HeroReveal>

        <HeroReveal delay={0.16}>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="#portfolio"
              onClick={(e) => handleTabLinkClick(e, 'portfolio')}
            >
              <span>Explore selected work</span>
              <Icon name="arrow-up-right" size={15} />
            </a>
            <a
              className="button button-secondary"
              href="#contacts"
              onClick={(e) => handleTabLinkClick(e, 'contacts')}
            >
              <span>Get in touch</span>
              <Icon name="arrow-up-right" size={15} />
            </a>
            {githubUrl && (
              <a
                className="text-link hero-github-link"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lawrence Ramirez on GitHub"
              >
                <Icon name="github" size={16} />
                <span>GitHub</span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            )}
          </div>
        </HeroReveal>
      </div>

      <HeroPortrait />

      <div className="hero-bottom">
        <span>
          SYSTEMS ARCHIVE • {projects.length} ENGINEERED REPOSITORIES • EDGE AI, BIOMETRICS &amp;
          CIVIC TECH
        </span>
        <a href="#portfolio" onClick={(e) => handleTabLinkClick(e, 'portfolio')}>
          INDEX 01–{String(projects.length).padStart(2, '0')}{' '}
          <Icon name="arrow-up-right" size={14} />
        </a>
      </div>
    </section>
  );
}
