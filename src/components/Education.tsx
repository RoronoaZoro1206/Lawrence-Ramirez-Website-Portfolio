import { education } from '../data/portfolio';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="education-section section container"
      aria-labelledby="education-heading"
    >
      <SectionHeading
        id="education-heading"
        number="04"
        label="EDUCATION & CREDENTIALS"
        title="Academic foundation & continuing study."
        description="Computing education, systems engineering coursework, and continuous technical specialization in web accessibility and application security."
      />

      <div className="education-grid">
        {education.map((item, index) => (
          <div className="education-card" key={item.id}>
            <div className="education-card-top">
              <div className="education-meta-bar">
                <span className="education-index-code">EDU-0{index + 1}</span>
                <span className="project-meta-sep" aria-hidden="true">
                  /
                </span>
                <span className="education-period">{item.period}</span>
              </div>
              {item.placeholder && (
                <span
                  className="placeholder-badge"
                  title="Structured placeholder entry — exact institution and degree details will be updated"
                >
                  Details coming soon
                </span>
              )}
            </div>

            <h3 className="education-degree">{item.degree}</h3>

            <p className="education-institution">
              <Icon name="graduation-cap" size={15} />
              <span>{item.institution}</span>
              <span className="project-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{item.location}</span>
            </p>

            <p className="education-summary">{item.summary}</p>

            <div className="education-highlights">
              <span className="highlights-label">ACADEMIC &amp; TECHNICAL FOCUS</span>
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
          </div>
        ))}
      </div>
    </section>
  );
}

