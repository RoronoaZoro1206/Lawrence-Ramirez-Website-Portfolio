import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Top viewport scroll progress indicator.
 * Smooth spring-interpolated progress via motion/react.
 * Suppressed under prefers-reduced-motion.
 */
export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />;
}
