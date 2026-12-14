import type { Mode } from '@/content/types';

export const MODES: readonly Mode[] = ['frontend', 'backend'];
export const DEFAULT_MODE: Mode = 'frontend';
export const MODE_STORAGE_KEY = 'portfolio:mode';
export const MODE_QUERY_PARAM = 'mode';
const MODE_EVENT = 'portfolio:modechange';

export const isMode = (value: unknown): value is Mode =>
  typeof value === 'string' && (MODES as readonly string[]).includes(value);

/** The single source of truth for the active mode is the `data-mode` attribute on <html>. */
export const getMode = (): Mode => {
  const current = document.documentElement.dataset.mode;
  return isMode(current) ? current : DEFAULT_MODE;
};

export const subscribeMode = (onChange: () => void): (() => void) => {
  window.addEventListener(MODE_EVENT, onChange);
  return () => window.removeEventListener(MODE_EVENT, onChange);
};

const applyMode = (mode: Mode): void => {
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {
    // Storage can be blocked (private mode); the mode still applies for this visit.
  }
  window.dispatchEvent(new Event(MODE_EVENT));
};

/**
 * Switches the whole page between its Frontend and Backend worlds.
 * Uses the View Transitions API for a circular reveal growing from `origin`
 * (usually the toggle button) when available and motion is allowed.
 */
export const setMode = (mode: Mode, origin?: { x: number; y: number }): void => {
  if (mode === getMode()) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduceMotion) {
    applyMode(mode);
    return;
  }

  const root = document.documentElement;
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.style.setProperty('--vt-r', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`);
  document.startViewTransition(() => applyMode(mode));
};
