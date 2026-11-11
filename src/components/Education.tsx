import { education, type EducationItem } from '../data/portfolio';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';

type EducationProps = {
  items?: EducationItem[];
};

export function Education({ items = education }: EducationProps) {
  return (
    <section
      id="education"
      className="education-section section container"
      aria-labelledby="education-heading"
    >
      <SectionHeading
        id="education-heading"
        number="04"
        label="EDUCATION & ACADEMIC RECORD"
        title="Academic foundation & honors."
        description="Undergraduate Information Technology engineering, scholarship distinction, and secondary STEM & foreign language honors."
      />

      <div className="education-grid">
        {items.map((item, index) => {
          const logoSrc = item.logo?.trim();
          const logoWebp = item.logoWebp?.trim();
          const logoAlt = item.logoAlt?.trim() || `${item.institution} Official Seal`;

          return (
            <article className="education-card" key={item.id}>
              <div className="education-card-top">
                <div className="education-meta-bar">
                  <span className="education-index-code">EDU-0{index + 1}</span>
                  <span className="project-meta-sep" aria-hidden="true">
                    /
                  </span>
                  <span className="education-period">{item.period}</span>
                </div>

                <div className="education-badges">
                  {item.honors && (
                    <span className="education-badge education-badge--honors">{item.honors}</span>
                  )}
                  {item.gpa && (
                    <span className="education-badge education-badge--gpa">
                      {item.jhsGpa ? `SHS: ${item.gpa}` : item.gpa}
                    </span>
                  )}
                  {item.jhsGpa && (
                    <span className="education-badge education-badge--gpa">
                      JHS: {item.jhsGpa.replace(/\s*\(JHS\)$/i, '')}
                    </span>
                  )}
                  {item.placeholder && (
                    <span
                      className="placeholder-badge"
                      title="Structured placeholder entry — exact institution and degree details will be updated"
                    >
                      Details coming soon
                    </span>
                  )}
                </div>
              </div>

              <div className="education-identity">
                {logoSrc && (
                  <div className="education-logo-frame">
                    <picture>
                      {logoWebp && <source srcSet={logoWebp} type="image/webp" />}
                      <img
                        src={logoSrc}
                        alt={logoAlt}
                        width={72}
                        height={72}
                        loading="lazy"
                        decoding="async"
                        className="education-logo-img"
                      />
                    </picture>
                  </div>
                )}

                <div className="education-title-group">
                  <h2 className="education-degree">{item.institution}</h2>
                  <p className="education-institution">
                    <Icon name="graduation-cap" size={15} />
                    <span>{item.degree}</span>
                    <span className="project-meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.location}</span>
                  </p>
                </div>
              </div>

              {(item.track ||
                item.scholarship ||
                item.specialProgram ||
                item.honors ||
                item.gpa ||
                item.jhsGpa) && (
                <dl className="education-specs">
                  {item.track && (
                    <div className="education-spec-cell">
                      <dt>{item.specialProgram ? 'TRACK / STRAND (SHS)' : 'PROGRAM & COLLEGE'}</dt>
                      <dd>{item.track}</dd>
                    </div>
                  )}
                  {item.scholarship && (
                    <div className="education-spec-cell">
                      <dt>SCHOLARSHIP DISTINCTION</dt>
                      <dd>{item.scholarship}</dd>
                    </div>
                  )}
                  {item.specialProgram && (
                    <div className="education-spec-cell">
                      <dt>SPECIAL PROGRAM (JHS · 2017 – 2020)</dt>
                      <dd>{item.specialProgram}</dd>
                    </div>
                  )}
                  {(item.honors || item.gpa || item.jhsGpa) && (
                    <div className="education-spec-cell">
                      <dt>
                        {item.scholarship ? 'ACADEMIC STANDING & GWA' : 'DISTINCTION & AVERAGE'}
                      </dt>
                      <dd>
                        {item.scholarship
                          ? [
                              item.gpa ? `${item.gpa} (General Weighted Average)` : null,
                              item.honors ? `${item.honors} (${item.period})` : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')
                          : [
                              item.honors ? `Graduated ${item.honors}` : null,
                              item.gpa ? (item.jhsGpa ? `${item.gpa} (SHS)` : item.gpa) : null,
                              item.jhsGpa ?? null,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              <p className="education-summary">{item.summary}</p>

              <div className="education-highlights">
                <span className="highlights-label">KEY ACHIEVEMENTS &amp; HIGHLIGHTS</span>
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
