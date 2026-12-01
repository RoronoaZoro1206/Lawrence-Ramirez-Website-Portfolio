import { useSyncExternalStore } from 'react';

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
export const INTERACTIVE_CURSOR_SELECTOR =
  'a, button, input, textarea, select, summary, label[for], [role="button"], [role="tab"], [role="link"]';

const BASE_LERP = 0.22;
const SETTLE_EPSILON = 0.15;

export interface CursorPoint {
  x: number;
  y: number;
}

/**
 * Frame-rate-independent linear interpolation step toward the target pointer coordinates.
 * Snaps to exact target coordinates once within SETTLE_EPSILON so the rAF loop can park when idle.
 */
export function stepCursorPosition(
  current: CursorPoint,
  target: CursorPoint,
  deltaMs = 16.667,
  baseLerp = BASE_LERP,
): { point: CursorPoint; settled: boolean } {
  const clampedDelta = Math.max(1, Math.min(deltaMs, 64));
  const alpha = 1 - Math.pow(1 - baseLerp, clampedDelta / 16.667);
  const nextX = current.x + (target.x - current.x) * alpha;
  const nextY = current.y + (target.y - current.y) * alpha;

  if (Math.hypot(target.x - nextX, target.y - nextY) <= SETTLE_EPSILON) {
    return { point: { x: target.x, y: target.y }, settled: true };
  }

  return { point: { x: nextX, y: nextY }, settled: false };
}

/** Detects whether an event target sits inside an interactive UI control. */
export function isInteractiveCursorTarget(target: unknown): boolean {
  if (!target || typeof target !== 'object') return false;
  const maybeEl = target as { closest?: (selector: string) => unknown };
  if (typeof maybeEl.closest !== 'function') return false;
  return Boolean(maybeEl.closest(INTERACTIVE_CURSOR_SELECTOR));
}

function subscribeMediaQuery(queryText: string, onChange: () => void) {
  const query = window.matchMedia(queryText);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function subscribeReducedMotion(onChange: () => void) {
  return subscribeMediaQuery(REDUCED_MOTION_QUERY, onChange);
}

function subscribeFinePointer(onChange: () => void) {
  return subscribeMediaQuery(FINE_POINTER_QUERY, onChange);
}

/** Tracks the visitor's reduced-motion preference without an animation library. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/** True only on devices with hover capability and a fine pointer (mouse / trackpad / stylus). */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia(FINE_POINTER_QUERY).matches,
    () => false,
  );
}
