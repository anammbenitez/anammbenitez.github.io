import type { Mode } from '@/content/types';

export const MODES: readonly Mode[] = ['frontend', 'backend'];
export const DEFAULT_MODE: Mode = 'frontend';
export const MODE_STORAGE_KEY = 'portfolio:mode';
export const MODE_QUERY_PARAM = 'mode';
const MODE_EVENT = 'portfolio:modechange';

/** Reference numbers shared by both views, in reading order (`data-section` on each section). */
const SECTION_ORDER = ['intro', 'projects', 'experience', 'stack', 'education', 'contact'] as const;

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

const visibleSections = (): HTMLElement[] =>
  Array.from(document.querySelectorAll<HTMLElement>('[data-section]')).filter((el) => el.offsetParent !== null);

/** The section the reader is on: the last one whose top has passed the upper third of the viewport. */
const currentSection = (): string | null => {
  const line = window.innerHeight * 0.33;
  let found: string | null = null;
  for (const el of visibleSections()) {
    if (el.getBoundingClientRect().top <= line) found = el.dataset.section ?? null;
  }
  return found;
};

/** Scrolls the new view to the same section, or the nearest later (then earlier) one it has. */
const restoreSection = (key: string | null): void => {
  if (!key) return;
  const available = new Map(visibleSections().map((el) => [el.dataset.section, el]));
  const start = SECTION_ORDER.indexOf(key as (typeof SECTION_ORDER)[number]);
  const candidates = [...SECTION_ORDER.slice(start), ...SECTION_ORDER.slice(0, start).reverse()];
  const target = candidates.map((k) => available.get(k)).find(Boolean);
  if (!target) return;
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) * 16 || 64;
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header - 24, behavior: 'instant' });
};

const applyMode = (mode: Mode): void => {
  const key = currentSection();
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {
    // Storage can be blocked (private mode); the mode still applies for this visit.
  }
  window.dispatchEvent(new Event(MODE_EVENT));
  restoreSection(key);
};

/**
 * Switches the whole page between its Frontend and Backend views and keeps the reader
 * at the same numbered section. Uses a short crossfade when the browser supports it
 * and motion is allowed.
 */
export const setMode = (mode: Mode): void => {
  if (mode === getMode()) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduceMotion) {
    applyMode(mode);
    return;
  }
  document.startViewTransition(() => applyMode(mode));
};
