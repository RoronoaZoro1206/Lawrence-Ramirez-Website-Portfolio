import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../lib/motion';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Staggered intro entrance primitive for above-the-fold Hero elements.
 * Keeps starting opacity high (>= 0.9) so text stays readable and WCAG AA-compliant
 * on every frame, and renders static markup under prefers-reduced-motion.
 */
export function HeroReveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) {
    return className ? <div className={className}>{children}</div> : <>{children}</>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.9, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Viewport-triggered subtle rise reveal for cards and rows down long pages.
 * Never traps content at opacity 0 during fast scrolling or automated audits.
 */
export function ScrollReveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) {
    return className ? <div className={className}>{children}</div> : <>{children}</>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.92, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.36, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
