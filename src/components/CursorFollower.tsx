import { useEffect, useRef } from 'react';
import {
  type CursorPoint,
  isInteractiveCursorTarget,
  stepCursorPosition,
  useFinePointer,
  usePrefersReducedMotion,
} from '../lib/motion';

/**
 * Subtle, theme-adaptive hollow circular cursor follower ring.
 * Keeps the native browser cursor visible, runs solely on fine-pointer devices when
 * reduced motion is off, and mutates GPU-composited transforms without React re-renders.
 */
export function CursorFollower() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasFinePointer = useFinePointer();
  const isEnabled = hasFinePointer && !prefersReducedMotion;
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isEnabled) return;
    const el = followerRef.current;
    if (!el) return;

    let rafId = 0;
    let isVisible = false;
    let lastTimestamp = 0;
    const current: CursorPoint = { x: 0, y: 0 };
    const target: CursorPoint = { x: 0, y: 0 };

    const applyTransform = (x: number, y: number) => {
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };

    const tick = (now: number) => {
      const dt = lastTimestamp > 0 ? now - lastTimestamp : 16.667;
      lastTimestamp = now;

      const { point, settled } = stepCursorPosition(current, target, dt);
      current.x = point.x;
      current.y = point.y;
      applyTransform(current.x, current.y);

      if (!settled && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTimestamp = 0;
      }
    };

    const hideRing = () => {
      isVisible = false;
      el.classList.remove('is-visible', 'is-interactive', 'is-pressed');
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastTimestamp = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        hideRing();
        return;
      }

      target.x = e.clientX;
      target.y = e.clientY;
      el.classList.toggle('is-interactive', isInteractiveCursorTarget(e.target));

      if (!isVisible) {
        current.x = target.x;
        current.y = target.y;
        applyTransform(current.x, current.y);
        isVisible = true;
        el.classList.add('is-visible');
        return;
      }

      if (!rafId) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      el.classList.toggle('is-interactive', isInteractiveCursorTarget(e.target));
      el.classList.add('is-pressed');
    };

    const handlePointerUp = () => {
      el.classList.remove('is-pressed');
    };

    const handleVisibilityChange = () => {
      if (document.hidden) hideRing();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', hideRing);
    window.addEventListener('blur', hideRing);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      hideRing();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', hideRing);
      window.removeEventListener('blur', hideRing);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div ref={followerRef} className="cursor-follower" aria-hidden="true">
      <div className="cursor-follower-ring" />
    </div>
  );
}
