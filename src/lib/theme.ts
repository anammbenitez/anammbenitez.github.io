/**
 * Light/dark theme. The inline script in `Base.astro` sets `data-theme` on <html> before first
 * paint (saved choice, else the system preference). This module wires the toggle and keeps
 * following the system until the visitor picks a side.
 */

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_COLOR: Record<Theme, string> = { light: '#fdfcff', dark: '#17141f' };

export const currentTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function apply(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
  });
}

/**
 * With the mobile menu open the whole screen is the frosted sheet (and its toggle is the only one on
 * phones). The page cross-fade below made that sheet's background vanish for a moment on iOS Safari,
 * so the swap goes through a plain veil of the new paper colour instead: it fades in over the sheet,
 * the theme changes underneath it, then it fades out. Two soft opacity ramps, about the length of the
 * page cross-fade.
 */
const VEIL_IN_MS = 260;
const VEIL_OUT_MS = 420;
let veiled = false;

function swapUnderVeil(theme: Theme): void {
  if (veiled) return;
  veiled = true;
  const veil = document.createElement('div');
  veil.setAttribute('aria-hidden', 'true');
  veil.className = 'theme-veil';
  veil.style.background = THEME_COLOR[theme];
  // Next to the sheet, so both cover the same area (on iOS 26+ that includes the browser bars).
  (document.querySelector('[data-site-header]') ?? document.body).append(veil);
  const done = (): void => {
    veil.remove();
    veiled = false;
  };
  veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: VEIL_IN_MS, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }).finished.then(
    () => {
      apply(theme);
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: VEIL_OUT_MS, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }).finished.then(done, done);
    },
    () => {
      apply(theme);
      done();
    },
  );
}

/**
 * Cross-fades the whole page between the two looks (CSS in `global.css`). The new side of the fade
 * is live, so the WebGL backdrop repaints in its new look as the fade starts. Do not await
 * animation frames in the callback: rendering is paused until it returns. Browsers without View
 * Transitions, and visitors who reduce motion, get the instant swap. The open mobile menu gets the
 * veil above.
 */
function switchTheme(theme: Theme): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    apply(theme);
    return;
  }
  if (document.querySelector('[data-menu-panel][data-open]') && typeof Element.prototype.animate === 'function') {
    swapUnderVeil(theme);
    return;
  }
  if (typeof document.startViewTransition !== 'function') {
    apply(theme);
    return;
  }
  document.startViewTransition(() => apply(theme));
}

let initialized = false;

export function initTheme(): void {
  if (initialized) return;
  initialized = true;

  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const saved = (): boolean => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      return false;
    }
  };

  apply(currentTheme());

  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element) || !e.target.closest('[data-theme-toggle]') || veiled) return;
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    switchTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage blocked: the choice still applies for this visit
    }
  });

  system.addEventListener('change', (e) => {
    if (!saved()) apply(e.matches ? 'dark' : 'light');
  });

  // The language swap rewrites attributes from the server HTML (aria-pressed included).
  window.addEventListener('portfolio:langchange', () => apply(currentTheme()));
}
