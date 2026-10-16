import { profile } from '../data/portfolio';
import { Icon } from './Icon';

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-grid" />
      <span className="art-coordinate coordinate-top">FIG. 01 — EXPLORATIONS</span>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="blue-sculpture">
        <div className="sculpture-cutout" />
      </div>
      <div className="art-code">
        <Icon name="code" />
      </div>
      <span className="art-dot dot-one" />
      <span className="art-dot dot-two" />
      <div className="art-caption">
        <span>IDEA</span>
        <span className="caption-line" />
        <span>EXPRESSION</span>
      </div>
      <span className="art-cross">+</span>
    </div>
  );
}

export function Hero() {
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
        </div>
      </div>
      <HeroArtwork />
      <div className="hero-bottom">
        <span>THOUGHTFUL IDEAS. INTENTIONAL EXECUTION.</span>
        <a href="#work">
          SCROLL TO EXPLORE <Icon name="arrow-down" />
        </a>
      </div>
    </section>
  );
}
