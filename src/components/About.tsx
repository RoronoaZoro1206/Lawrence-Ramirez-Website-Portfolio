import { profile, skillGroups } from '../data/portfolio';
import { Icon } from './Icon';

export function About() {
  return (
    <section id="about" className="about-section section container" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="eyebrow">
          <span className="section-number">02</span> / THE PERSON BEHIND THE CODE
        </p>
        <h2 id="about-title">
          A little context.
          <br />
          <span className="muted-heading">A lot of curiosity.</span>
        </h2>
        <p>{profile.about}</p>
        <p>{profile.approach}</p>
        <div className="about-signature">
          <Icon name="asterisk" />
          <span>{profile.name}</span>
        </div>
      </div>
      <div className="skills-panel">
        <div className="skills-heading">
          <h3>The toolkit</h3>
          <Icon name="code" />
        </div>
        <p className="skills-intro">The languages and tools behind the work.</p>
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.label}>
            <h4>{group.label}</h4>
            <ul className="tags skill-tags">
              {group.items.map((item, i) => (
                <li key={`${item}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="skills-note">
          Continuously exploring modern frameworks, distributed architectures, and machine learning
          systems.
        </p>
      </div>
    </section>
  );
}
