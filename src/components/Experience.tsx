import { experiences } from '../data/portfolio';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';

export function Experience({
  onSkillClick,
}: {
  onSkillClick?: (skill: string) => void;
} = {}) {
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
        title="Engineering experience & delivery."
        description="Applied software engineering across full-stack web architectures, edge AI inference, biometric hardware integration, and public-sector informatics."
      />

      <ol className="experience-ledger">
        {experiences.map((item, index) => (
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
                <h3>{item.role}</h3>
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
    </section>
  );
}

