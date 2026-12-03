import { profile, projects, skillGroups } from '../data/portfolio';
import { canFilterProjectsBySkill } from '../lib/skills';
import { Icon } from './Icon';
import { ScrollReveal } from './Reveal';

const ENGINEERING_LEDGER = [
  {
    code: '01 · EDGE AI & TELEMETRY',
    role: 'Computer Vision & IoT Systems',
    scope: 'Python · FastAPI · YOLO26 · PyTorch · OpenCV · C++ (Arduino)',
    summary:
      'Engineered dual-stage YOLO26/OpenCV defect detection and Scikit-Learn spoilage regression pipelines connected to Arduino DHT22 serial sensors and Windows GDI / macOS CUPS label printing.',
  },
  {
    code: '02 · ENTERPRISE & BIOMETRICS',
    role: 'Hardware SDK & Real-Time Operations',
    scope: 'C# · ASP.NET Core (.NET 8/9) · ZKTeco SDK · SignalR · Npgsql',
    summary:
      'Built low-latency biometric fingerprint verification and campus asset lifecycle platforms using Repository & Service patterns, PostgreSQL stored procedures/triggers, and live SignalR hubs.',
  },
  {
    code: '03 · CIVIC, GIS & RELATIONAL',
    role: 'Public-Sector Web, Mapping & Persistence',
    scope: 'PHP 8 · PostgreSQL · Leaflet.js · OAuth 2.0',
    summary:
      'Architected municipal citizen portals and regional Indigenous Peoples scholarship registries with parameterized PDO persistence, Leaflet.js geospatial heatmaps, and Google OAuth 2.0 authentication.',
  },
  {
    code: '04 · FRONTEND & SECURITY',
    role: 'Accessible Design Systems & Defense-in-Depth',
    scope: 'React 19 · TypeScript · Tailwind CSS · WCAG 2.1 AA · OWASP',
    summary:
      'Implemented token-driven editorial and dashboard interfaces verified with Playwright and Axe-Core, hardened with CSRF/XSS defenses, BCrypt hashing, rate limiting, and strict URL sanitization.',
  },
];

export function About({
  onSkillClick,
}: {
  onSkillClick?: (skill: string) => void;
} = {}) {
  return (
    <section id="skills" className="about-section section container" aria-labelledby="skills-title">
      <span id="about" className="section-anchor" aria-hidden="true" />
      <div className="about-copy">
        <p className="eyebrow">
          <span className="section-number">03</span> / SKILLS &amp; ARCHITECTURE
        </p>
        <h1 id="skills-title">
          Disciplined engineering.
          <br />
          <span className="muted-heading">Built for real-world reliability.</span>
        </h1>
        <p>{profile.about}</p>
        <p>{profile.approach}</p>

        <div className="engineering-ledger" aria-label="Stack and methodologies across domains">
          <div className="ledger-header">
            <span>STACK &amp; METHODOLOGIES // ARCHITECTURAL DISCIPLINES</span>
          </div>
          {ENGINEERING_LEDGER.map((entry, index) => (
            <ScrollReveal key={entry.code} delay={index * 0.04}>
              <div className="ledger-row">
                <div className="ledger-meta">
                  <span className="ledger-code">{entry.code}</span>
                  <span className="ledger-scope">{entry.scope}</span>
                </div>
                <div className="ledger-body">
                  <h2>{entry.role}</h2>
                  <p>{entry.summary}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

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
              Full-Stack Engineer
            </span>
          </div>
        </div>
      </div>

      <div className="skills-panel">
        <div className="skills-heading">
          <div>
            <span className="skills-eyebrow">SPECIFICATION MATRIX</span>
            <h2>The toolkit</h2>
          </div>
          <Icon name="terminal" size={18} />
        </div>
        <p className="skills-intro">
          Core web, mobile, AI, hardware, and backend technologies aligned with {projects.length}{' '}
          engineered repositories and companion apps. Select a stack pill to filter matching
          projects in Portfolio.
        </p>

        <div className="skill-groups-table">
          {skillGroups.map((group, idx) => (
            <ScrollReveal key={group.label} delay={idx * 0.04}>
              <div className="skill-group">
                <div className="skill-group-header">
                  <span className="skill-group-index">{String(idx + 1).padStart(2, '0')}</span>
                  <h3>{group.label}</h3>
                  <span className="skill-group-count">{group.items.length}</span>
                </div>
                <ul className="tags skill-tags">
                  {group.items.map((item, i) => {
                    const isFilterable =
                      Boolean(onSkillClick) && canFilterProjectsBySkill(projects, item);

                    return (
                      <li key={`${item}-${i}`}>
                        {isFilterable && onSkillClick ? (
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
                          <span
                            className="skill-tag-static"
                            title={
                              item.includes('React Native')
                                ? 'Companion mobile application stack (BananaVision Mobile)'
                                : item === 'Vercel'
                                  ? 'Production deployment & hosting platform'
                                  : item === 'Figma'
                                    ? 'UI mockups & interface design workflow'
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
          ))}
        </div>

        <p className="skills-note">
          <Icon name="check" size={13} />
          <span>
            Grounded in real systems spanning BananaVision, Fingerprint Attendance, SupremeShare,
            CebuCare, Cebu City Replica, and companion apps.
          </span>
        </p>
      </div>
    </section>
  );
}
