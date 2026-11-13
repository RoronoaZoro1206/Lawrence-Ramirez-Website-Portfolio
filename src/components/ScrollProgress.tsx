import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../lib/motion';

/**
 * Top viewport scroll progress indicator.
 * Updated once per animation frame from the scroll position; smoothing is a CSS transition.
 * Suppressed under prefers-reduced-motion.
 */
export function ScrollProgress() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <div
      ref={barRef}
      className="scroll-progress-bar"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  );
}
