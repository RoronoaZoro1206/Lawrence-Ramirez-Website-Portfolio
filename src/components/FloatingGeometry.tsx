import { useReducedMotion } from 'motion/react';

/**
 * Decorative floating geometric shapes that drift across a section background.
 * Uses SVG primitives for WCAG compliance (decorative exception).
 * All shapes are engineering-themed: hexagons, brackets, circuit traces.
 * Suppressed under prefers-reduced-motion.
 */

interface GeoShape {
  kind: 'hexagon' | 'bracket' | 'circuit' | 'diamond' | 'ring';
  x: string;
  y: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  rotate: number;
}

const shapes: GeoShape[] = [
  {
    kind: 'hexagon',
    x: '8%',
    y: '12%',
    size: 28,
    delay: '0s',
    duration: '14s',
    opacity: 0.08,
    rotate: 15,
  },
  {
    kind: 'bracket',
    x: '88%',
    y: '22%',
    size: 22,
    delay: '2s',
    duration: '18s',
    opacity: 0.06,
    rotate: -8,
  },
  {
    kind: 'circuit',
    x: '72%',
    y: '68%',
    size: 32,
    delay: '5s',
    duration: '20s',
    opacity: 0.07,
    rotate: 30,
  },
  {
    kind: 'diamond',
    x: '15%',
    y: '78%',
    size: 18,
    delay: '3s',
    duration: '16s',
    opacity: 0.06,
    rotate: 45,
  },
  {
    kind: 'ring',
    x: '55%',
    y: '8%',
    size: 24,
    delay: '7s',
    duration: '22s',
    opacity: 0.07,
    rotate: 0,
  },
  {
    kind: 'hexagon',
    x: '92%',
    y: '82%',
    size: 20,
    delay: '4s',
    duration: '17s',
    opacity: 0.05,
    rotate: -20,
  },
  {
    kind: 'bracket',
    x: '35%',
    y: '92%',
    size: 26,
    delay: '8s',
    duration: '19s',
    opacity: 0.06,
    rotate: 12,
  },
];

function ShapeSVG({ kind, size }: { kind: GeoShape['kind']; size: number }) {
  const s = size;
  const half = s / 2;

  switch (kind) {
    case 'hexagon':
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M12 2 L21.5 7.5 L21.5 16.5 L12 22 L2.5 16.5 L2.5 7.5 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      );
    case 'bracket':
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M8 4 L4 4 L4 20 L8 20"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M16 4 L20 4 L20 20 L16 20"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'circuit':
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" />
          <path d="M12 2 V9 M12 15 V22 M2 12 H9 M15 12 H22" stroke="currentColor" strokeWidth="1" />
          <circle cx="12" cy="2" r="1.5" fill="currentColor" />
          <circle cx="12" cy="22" r="1.5" fill="currentColor" />
          <circle cx="2" cy="12" r="1.5" fill="currentColor" />
          <circle cx="22" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'diamond':
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.2"
            transform={`rotate(45 12 12)`}
          />
        </svg>
      );
    case 'ring':
      return (
        <svg
          width={s}
          height={s}
          viewBox={`0 0 ${s} ${s}`}
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            cx={half}
            cy={half}
            r={half - 2}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
        </svg>
      );
  }
}

export function FloatingGeometry() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div className="floating-geometry" aria-hidden="true">
      {shapes.map((shape, i) => (
        <span
          key={i}
          className="geo-shape"
          style={
            {
              left: shape.x,
              top: shape.y,
              animationDelay: shape.delay,
              animationDuration: shape.duration,
              '--geo-opacity': shape.opacity,
              '--geo-rotate': `${shape.rotate}deg`,
            } as React.CSSProperties
          }
        >
          <ShapeSVG kind={shape.kind} size={shape.size} />
        </span>
      ))}
    </div>
  );
}
