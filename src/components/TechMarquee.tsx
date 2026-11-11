import { useReducedMotion } from 'motion/react';
import { Icon, type IconName } from './Icon';

interface MarqueeItem {
  icon: IconName;
  text: string;
  tag: string;
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  { icon: 'eye', text: 'YOLO26 & OpenCV Computer Vision', tag: 'AI/ML' },
  { icon: 'database', text: 'PostgreSQL, SQLite & MySQL Persistence', tag: 'Database' },
  { icon: 'shield', text: 'OWASP Top 10 & BCrypt Hardened', tag: 'Security' },
  { icon: 'fingerprint', text: 'ZKTeco Biometric SDK Integration', tag: 'Hardware' },
  { icon: 'terminal', text: 'ASP.NET Core, FastAPI & SignalR', tag: 'Backend' },
  { icon: 'layers', text: 'React 19, TypeScript & Tailwind CSS', tag: 'Frontend' },
  { icon: 'cpu', text: 'Arduino C++ & PySerial Telemetry', tag: 'Embedded' },
  { icon: 'check', text: 'WCAG 2.1 AA Accessible Systems', tag: 'Standards' },
];

export function TechMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="disciplines"
      className="tech-marquee-wrapper"
      aria-label="Core engineering capabilities and active disciplines"
    >
      <div className="tech-marquee-inner">
        <div className={`tech-marquee-track ${shouldReduceMotion ? 'reduced-motion' : ''}`}>
          {/* Two identical sets for seamless continuous CSS loop */}
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div className="marquee-pill" key={`${item.text}-${idx}`}>
              <span className="marquee-tag">{item.tag}</span>
              <Icon name={item.icon} size={13} className="marquee-icon" />
              <span className="marquee-text">{item.text}</span>
              <span className="marquee-separator" aria-hidden="true">
                •
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
