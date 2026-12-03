import { profile, projects, skillGroups } from '../data/portfolio';
import { canFilterProjectsBySkill } from '../lib/skills';
import { Icon } from './Icon';
import { ScrollReveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About({
  onSkillClick,
}: {
  onSkillClick?: (skill: string) => void;
} = {}) {
  return (
    <section id="skills" className="about-section section container" aria-labelledby="skills-title">
      <span id="about" className="section-anchor" aria-hidden="true" />

      <SectionHeading
        id="skills-title"
        number="03"
        label="SKILLS // THE TOOLKIT"
        title="Technical skills."
        description="Core technologies across web, mobile companion, edge AI, and hardware-integrated systems—aligned directly with my built repositories."
      />

      <ul className="skills-cards-grid" aria-label="Technical skill categories">
        {skillGroups.map((group, idx) => (
          <li key={group.label} className="skill-card-item">
            <ScrollReveal delay={idx * 0.04} className="skill-card-reveal">
              <div className="skill-card">
                <div className="skill-card-icon-badge" aria-hidden="true">
                  <Icon name={group.icon} size={20} />
                </div>

                <h2 className="skill-card-title">{group.label}</h2>

                <ul className="skill-card-pills">
                  {group.items.map((item) => {
                    const isFilterable =
                      Boolean(onSkillClick) && canFilterProjectsBySkill(projects, item);

                    return (
                      <li key={item} className="skill-pill-item">
                        {isFilterable && onSkillClick ? (
                          <button
                            type="button"
                            className="skill-pill is-interactive"
                            onClick={() => onSkillClick(item)}
                            title={`Filter Portfolio projects by ${item}`}
                            aria-label={`Filter Portfolio projects by ${item}`}
                          >
                            {item}
                          </button>
                        ) : (
                          <span
                            className="skill-pill"
                            title={
                              item.includes('React Native')
                                ? 'Mobile companion stack (BananaVision Mobile)'
                                : item === 'Vercel'
                                  ? 'Production deployment & edge hosting'
                                  : item === 'Figma'
                                    ? 'UI/UX wireframing & system mockups'
                                    : item
                            }
                          >
                            {item}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </ScrollReveal>
          </li>
        ))}
      </ul>

      <div className="skills-about-strip">
        <div className="about-signature">
          <div className="about-avatar-frame">
            <picture>
              <source srcSet="/lawrence-profile-100.webp 100w" sizes="48px" type="image/webp" />
              <img
                src="/lawrence-profile.png"
                alt="Lawrence Ramirez"
                className="about-avatar"
                width="48"
                height="48"
                loading="eager"
              />
            </picture>
          </div>
          <div className="about-sig-info">
            <span className="sig-name">{profile.name}</span>
            <span className="sig-role">
              <Icon name="location" size={13} /> Cebu, Philippines · BSIT Student &amp; Aspiring
              Full-Stack / AI Systems Engineer
            </span>
          </div>
        </div>

        <p className="skills-approach-copy">{profile.approach}</p>

        <p className="skills-note">
          <Icon name="check" size={14} />
          <span>
            Select any highlighted project pill above to filter matching systems in{' '}
            <strong>Portfolio</strong>.
          </span>
        </p>
      </div>
    </section>
  );
}
