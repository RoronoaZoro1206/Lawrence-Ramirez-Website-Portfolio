import { motion, useReducedMotion } from 'motion/react';
import { profile, skillGroups } from '../data/portfolio';
import { Icon, type IconName } from './Icon';

function getGroupIcon(label: string): IconName {
  const lower = label.toLowerCase();
  if (lower.includes('language')) return 'terminal';
  if (lower.includes('framework')) return 'layers';
  if (lower.includes('database')) return 'database';
  if (lower.includes('methodolog') || lower.includes('concept')) return 'sparkles';
  return 'code';
}

export function About({
  onSkillClick,
}: {
  onSkillClick?: (skill: string) => void;
} = {}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="about-section section container" aria-labelledby="about-title">
      <motion.div
        className="about-copy"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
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

        <div className="principles-grid">
          <div className="principle-card">
            <div className="principle-header">
              <Icon name="layers" size={15} />
              <h3>Resilient Architecture</h3>
            </div>
            <p>Clean system boundaries, high concurrency tolerance, and strict type safety.</p>
          </div>
          <div className="principle-card">
            <div className="principle-header">
              <Icon name="shield" size={15} />
              <h3>Security-First Mindset</h3>
            </div>
            <p>OWASP top 10 defense, timing-safe BCrypt hashing, and parameterized queries.</p>
          </div>
          <div className="principle-card">
            <div className="principle-header">
              <Icon name="sparkles" size={15} />
              <h3>Accessible & Performant</h3>
            </div>
            <p>Strict WCAG 2.1 AA compliance, local system fonts, and zero-CDN tracking.</p>
          </div>
        </div>

        <div className="about-signature">
          <div className="about-avatar-frame">
            <img
              src="/lawrence-profile.png"
              alt="Lawrence Ramirez"
              className="about-avatar"
              width="50"
              height="50"
              loading="lazy"
            />
            <span className="avatar-online-dot" aria-hidden="true" />
          </div>
          <div className="about-sig-info">
            <span className="sig-name">{profile.name}</span>
            <span className="sig-role">
              <Icon name="location" size={13} /> Cebu, Philippines • Full-Stack Engineer
            </span>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="skills-panel"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.08 }}
      >
        <div className="skills-heading">
          <h3>The toolkit</h3>
          <Icon name="code" size={22} />
        </div>
        <p className="skills-intro">The languages, frameworks, and tools behind the work.</p>
        {skillGroups.map((group) => {
          const groupIcon = getGroupIcon(group.label);
          return (
            <div className="skill-group" key={group.label}>
              <div className="skill-group-header">
                <Icon name={groupIcon} size={15} />
                <h4>{group.label}</h4>
              </div>
              <ul className="tags skill-tags">
                {group.items.map((item, i) => (
                  <motion.li
                    key={`${item}-${i}`}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.06, y: -2 }}
                    transition={{ duration: 0.15 }}
                  >
                    {onSkillClick ? (
                      <button
                        type="button"
                        className="skill-tag-btn"
                        onClick={() => onSkillClick(item)}
                        title={`Filter work projects by ${item}`}
                        aria-label={`View projects built with ${item}`}
                      >
                        {item}
                      </button>
                    ) : (
                      item
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>
          );
        })}
        <p className="skills-note">
          <Icon name="check" size={13} /> Continuously exploring modern frameworks, distributed edge
          architectures, time-series telemetry, and machine learning systems.
        </p>
      </motion.div>
    </section>
  );
}
