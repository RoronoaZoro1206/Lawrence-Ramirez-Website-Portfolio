import { profile, skillGroups } from '../data/portfolio';
import { Icon } from './Icon';

const ENGINEERING_LEDGER = [
  {
    code: '01 · EDGE AI & TELEMETRY',
    role: 'Computer Vision & IoT Systems',
    scope: 'Python · FastAPI · YOLO26 · Arduino',
    summary:
      'Engineered real-time agricultural defect detection and spoilage regression pipelines connected to environmental microcontroller sensors and automated thermal receipt dispatch.',
  },
  {
    code: '02 · ENTERPRISE & BIOMETRICS',
    role: 'Hardware SDK & Real-Time Operations',
    scope: 'C# · .NET 8/9 · ZKTeco SDK · SignalR',
    summary:
      'Built low-latency biometric fingerprint verification and campus asset lifecycle platforms with hot-plug scanner integration, live WebSocket feedback, and multi-tier RBAC audit trails.',
  },
  {
    code: '03 · CIVIC & PUBLIC SECTOR',
    role: 'Accessible Web & Relational Platforms',
    scope: 'PHP · TypeScript · PostgreSQL · WCAG 2.1 AA',
    summary:
      'Architected municipal citizen portals and regional scholarship registries with normalized relational schemas, OWASP Top 10 security hardening, and verified accessibility compliance.',
  },
];

export function About({
  onSkillClick,
}: {
  onSkillClick?: (skill: string) => void;
} = {}) {
  return (
    <section id="about" className="about-section section container" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="eyebrow">
          <span className="section-number">02</span> / ENGINEERING PROFILE &amp; ARCHITECTURE
        </p>
        <h2 id="about-title">
          Disciplined engineering.
          <br />
          <span className="muted-heading">Built for real-world reliability.</span>
        </h2>
        <p>{profile.about}</p>
        <p>{profile.approach}</p>

        <div className="engineering-ledger" aria-label="Core engineering domains and impact">
          <div className="ledger-header">
            <span>ENGINEERING DOMAINS &amp; ARCHITECTURAL FOCUS</span>
          </div>
          {ENGINEERING_LEDGER.map((entry) => (
            <div className="ledger-row" key={entry.code}>
              <div className="ledger-meta">
                <span className="ledger-code">{entry.code}</span>
                <span className="ledger-scope">{entry.scope}</span>
              </div>
              <div className="ledger-body">
                <h3>{entry.role}</h3>
                <p>{entry.summary}</p>
              </div>
            </div>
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
              <Icon name="location" size={13} /> Cebu, Philippines · Full-Stack Software Engineer
            </span>
          </div>
        </div>
      </div>

      <div className="skills-panel">
        <div className="skills-heading">
          <div>
            <span className="skills-eyebrow">SPECIFICATION MATRIX</span>
            <h3>Technical stack</h3>
          </div>
          <Icon name="terminal" size={18} />
        </div>
        <p className="skills-intro">
          Languages, frameworks, data stores, and engineering practices verified across production
          repositories. Select any item to filter projects above.
        </p>

        <div className="skill-groups-table">
          {skillGroups.map((group, idx) => (
            <div className="skill-group" key={group.label}>
              <div className="skill-group-header">
                <span className="skill-group-index">0{idx + 1}</span>
                <h4>{group.label}</h4>
                <span className="skill-group-count">{group.items.length}</span>
              </div>
              <ul className="tags skill-tags">
                {group.items.map((item, i) => (
                  <li key={`${item}-${i}`}>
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
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="skills-note">
          <Icon name="check" size={13} />
          <span>
            Grounded in empirical repository usage across edge inference, hardware SDKs, relational
            persistence, and WCAG 2.1 AA web interfaces.
          </span>
        </p>
      </div>
    </section>
  );
}
