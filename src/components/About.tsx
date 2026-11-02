import type { Variants } from 'motion/react';
import { motion, useReducedMotion } from 'motion/react';
import { profile, skillGroups } from '../data/portfolio';
import { FloatingGeometry } from './FloatingGeometry';
import { Icon, type IconName } from './Icon';

function getGroupIcon(label: string): IconName {
  const lower = label.toLowerCase();
  if (lower.includes('language')) return 'terminal';
  if (lower.includes('framework')) return 'layers';
  if (lower.includes('database')) return 'database';
  if (lower.includes('methodolog') || lower.includes('concept')) return 'sparkles';
  return 'code';
}

const PRINCIPLES = [
  {
    icon: 'layers' as const,
    title: 'Resilient Architecture',
    desc: 'Clean system boundaries, high concurrency tolerance, and strict type safety.',
  },
  {
    icon: 'shield' as const,
    title: 'Security-First Mindset',
    desc: 'OWASP top 10 defense, timing-safe BCrypt hashing, and parameterized queries.',
  },
  {
    icon: 'sparkles' as const,
    title: 'Accessible & Performant',
    desc: 'Strict WCAG 2.1 AA compliance, local system fonts, and zero-CDN tracking.',
  },
];

function PrinciplesGrid({ shouldReduceMotion }: { shouldReduceMotion: boolean | null }) {
  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 28,
      scale: shouldReduceMotion ? 1 : 0.96,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      className="principles-grid"
      variants={gridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
    >
      {PRINCIPLES.map((principle) => (
        <motion.div
          className="principle-card"
          key={principle.title}
          variants={cardVariants}
          onMouseMove={(e) => {
            if (shouldReduceMotion) return;
            const rect = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
            e.currentTarget.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
          }}
          whileHover={
            shouldReduceMotion ? undefined : { scale: 1.02, transition: { duration: 0.2 } }
          }
        >
          <div className="principle-header">
            <Icon name={principle.icon} size={15} />
            <h3>{principle.title}</h3>
          </div>
          <p>{principle.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function About({
  onSkillClick,
}: {
  onSkillClick?: (skill: string) => void;
} = {}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="about-section section container" aria-labelledby="about-title">
      <FloatingGeometry />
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

        <PrinciplesGrid shouldReduceMotion={shouldReduceMotion} />

        <div className="about-signature">
          <div className="about-avatar-frame">
            <picture>
              <source srcSet="/lawrence-profile-100.webp 100w" sizes="50px" type="image/webp" />
              <img
                src="/lawrence-profile.png"
                alt="Lawrence Ramirez"
                className="about-avatar"
                width="50"
                height="50"
                loading="lazy"
              />
            </picture>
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
        onMouseMove={(e) => {
          if (shouldReduceMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--skills-x', `${e.clientX - rect.left}px`);
          e.currentTarget.style.setProperty('--skills-y', `${e.clientY - rect.top}px`);
        }}
        whileHover={shouldReduceMotion ? undefined : { y: -3, transition: { duration: 0.25 } }}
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
