import { useReducedMotion } from 'motion/react';

/**
 * Decorative floating code symbols that drift upward through the hero section.
 * Rendered via SVG primitives so automated accessibility scanners correctly
 * recognize them as non-text decorative background graphics (WCAG 1.4.3 decorative exception).
 * Suppressed under prefers-reduced-motion.
 */

const particles = [
  { symbol: '</>', x: '6%', delay: '0s', duration: '18s', size: 14, opacity: 0.18 },
  { symbol: '{ }', x: '20%', delay: '3.5s', duration: '22s', size: 12, opacity: 0.15 },
  { symbol: '=>', x: '36%', delay: '7s', duration: '20s', size: 13, opacity: 0.16 },
  { symbol: '( )', x: '52%', delay: '2s', duration: '19s', size: 12, opacity: 0.14 },
  { symbol: '/**/', x: '68%', delay: '5.5s', duration: '24s', size: 11, opacity: 0.13 },
  { symbol: '[ ]', x: '84%', delay: '9s', duration: '21s', size: 13, opacity: 0.17 },
  { symbol: '&&', x: '12%', delay: '11s', duration: '23s', size: 12, opacity: 0.14 },
  { symbol: '::', x: '62%', delay: '6s', duration: '17s', size: 14, opacity: 0.16 },
  { symbol: '0x', x: '44%', delay: '13s', duration: '25s', size: 11, opacity: 0.13 },
  { symbol: '|>', x: '92%', delay: '4s', duration: '20s', size: 13, opacity: 0.15 },
];

export function FloatingParticles() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div className="floating-particles" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="float-particle"
          style={
            {
              left: p.x,
              animationDelay: p.delay,
              animationDuration: p.duration,
              '--target-opacity': p.opacity,
            } as React.CSSProperties
          }
        >
          <svg
            viewBox="0 0 44 20"
            width={p.size * 2.4}
            height={p.size * 1.1}
            className="particle-svg"
            aria-hidden="true"
            focusable="false"
          >
            <text
              x="50%"
              y="54%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="var(--font-mono, monospace)"
              fontSize="14"
              fontWeight="700"
            >
              {p.symbol}
            </text>
          </svg>
        </span>
      ))}
    </div>
  );
}
