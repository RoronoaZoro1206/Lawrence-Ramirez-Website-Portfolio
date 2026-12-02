import type { MouseEvent } from 'react';
import { experiences, type ExperienceItem, projects } from '../data/portfolio';
import type { TabId } from '../lib/router';
import { Icon } from './Icon';
import { ScrollReveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Experience({
  items = experiences,
  onSkillClick,
  onNavigate,
}: {
  items?: ExperienceItem[];
  onSkillClick?: (skill: string) => void;
  onNavigate?: (tab: TabId) => void;
} = {}) {
  const handleTabLinkClick = (e: MouseEvent<HTMLAnchorElement>, tab: TabId) => {
    if (onNavigate && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(tab);
    }
  };

  return (
    <section
      id="experience"
      className="experience-section section container"
      aria-labelledby="experience-heading"
    >
      <SectionHeading
        id="experience-heading"
        number="02"
        label="PROFESSIONAL EXPERIENCE"
        title={
          items.length > 0
            ? 'Engineering experience & delivery.'
            : 'Experience & early-career readiness.'
        }
        description={
          items.length > 0
            ? 'Applied software engineering across full-stack web architectures, edge AI inference, biometric hardware integration, and public-sector informatics.'
            : 'Honest career ledger for an undergraduate BSIT builder — actively shipping applied systems and ready for internships, OJT, and junior software roles.'
        }
      />

      {items.length > 0 ? (
        <ol className="experience-ledger">
          {items.map((item, index) => (
            <li className="experience-card" key={item.id}>
              <div className="experience-meta-col">
                <div className="experience-index-row">
                  <span className="experience-index-code">EXP-0{index + 1}</span>
                  {item.placeholder && (
                    <span
                      className="placeholder-badge"
                      title="Structured placeholder entry — exact organization and timeline details will be updated"
                    >
                      Details coming soon
                    </span>
                  )}
                </div>
                <span className="experience-period">{item.period}</span>
                <span className="experience-location">
                  <Icon name="location" size={13} />
                  <span>{item.location}</span>
                </span>
              </div>

              <div className="experience-content-col">
                <div className="experience-header">
                  <h2>{item.role}</h2>
                  <p className="experience-org">
                    <Icon name="briefcase" size={14} />
                    <span>{item.organization}</span>
                  </p>
                </div>

                <p className="experience-summary">{item.summary}</p>

                <div className="experience-highlights">
                  <span className="highlights-label">KEY RESPONSIBILITIES &amp; DELIVERABLES</span>
                  <ul className="highlights-list">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx}>
                        <span className="highlight-marker" aria-hidden="true">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.technologies.length > 0 && (
                  <div className="experience-tags">
                    <span className="tags-label">CORE TECHNOLOGIES</span>
                    <ul className="tags" aria-label={`${item.role} technologies`}>
                      {item.technologies.map((tech) => (
                        <li key={tech} className={onSkillClick ? 'tag-item' : ''}>
                          {onSkillClick ? (
                            <button
                              type="button"
                              className="tag-btn"
                              onClick={() => onSkillClick(tech)}
                              title={`Filter portfolio projects by ${tech}`}
                            >
                              {tech}
                            </button>
                          ) : (
                            tech
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <ScrollReveal>
          <article className="experience-empty-card" aria-labelledby="experience-empty-heading">
            <div className="education-card-top">
              <div className="education-meta-bar">
                <span className="experience-index-code">EXP-00</span>
                <span className="project-meta-sep" aria-hidden="true">
                  /
                </span>
                <span className="education-period">EARLY-CAREER STATUS</span>
              </div>

              <div className="education-badges">
                <span className="education-badge education-badge--honors">
                  <span className="status-dot" aria-hidden="true" />
                  <span>Open to OJT &amp; Internships</span>
                </span>
                <span className="education-badge education-badge--gpa">
                  BSIT Student (2023 – 2027)
                </span>
              </div>
            </div>

            <h2 id="experience-empty-heading" className="experience-empty-title">
              Formal Work Experience: Not Yet Available — Currently a Student
            </h2>

            <p className="experience-empty-affiliation">
              <Icon name="graduation-cap" size={15} />
              <span>Bachelor of Science in Information Technology (BSIT)</span>
              <span className="project-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>Cebu Technological University – Main Campus (2023 – 2027)</span>
              <span className="project-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="experience-empty-loc">
                <Icon name="location" size={13} />
                <span>Cebu City, Philippines</span>
              </span>
            </p>

            <p className="experience-empty-summary">
              I am currently a full-time undergraduate BSIT student (CHED TDP-TES Scholar · 1.48
              Current GWA) and do not yet hold formal corporate work experience. Rather than listing
              filler roles, I focus on architecting and testing complete software systems—spanning
              full-stack web applications, edge computer vision pipelines, and biometric hardware
              integrations—and am actively open to{' '}
              <strong>
                OJT / internships, junior software roles, and collaborative engineering projects
              </strong>
              .
            </p>

            <dl className="education-specs">
              <div className="education-spec-cell">
                <dt>CURRENT ACADEMIC STANDING</dt>
                <dd>
                  BSIT Undergraduate · Cebu Technological University – Main Campus (1.48 Current GWA
                  · CHED TDP-TES Scholar)
                </dd>
              </div>
              <div className="education-spec-cell">
                <dt>OPEN OPPORTUNITIES</dt>
                <dd>
                  OJT / Software Engineering Internships, Junior Software Roles &amp; Collaborative
                  Engineering Projects
                </dd>
              </div>
              <div className="education-spec-cell">
                <dt>VERIFIED PROOF OF CAPABILITY</dt>
                <dd>
                  {projects.length} End-to-End Repositories · Automated Test Suites · Cisco
                  Cybersecurity Credential
                </dd>
              </div>
            </dl>

            <div className="experience-empty-footer">
              <span className="highlights-label">EXPLORE VERIFIED WORK &amp; CREDENTIALS</span>
              <div className="experience-empty-actions">
                <a
                  className="button button-primary"
                  href="#portfolio"
                  onClick={(e) => handleTabLinkClick(e, 'portfolio')}
                >
                  <span>Portfolio — {projects.length} engineered systems</span>
                  <Icon name="arrow-up-right" size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href="#education"
                  onClick={(e) => handleTabLinkClick(e, 'education')}
                >
                  <span>Education &amp; Credentials</span>
                  <Icon name="arrow-up-right" size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href="#contacts"
                  onClick={(e) => handleTabLinkClick(e, 'contacts')}
                >
                  <span>Contacts</span>
                  <Icon name="arrow-up-right" size={15} />
                </a>
              </div>
            </div>
          </article>
        </ScrollReveal>
      )}
    </section>
  );
}
