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
 * Cross-fades the whole page between the two looks (CSS in `global.css`). The new side of the fade
 * is live, so the WebGL backdrop repaints in its new look as the fade starts. Do not await
 * animation frames in the callback: rendering is paused until it returns. Browsers without View
 * Transitions, and visitors who reduce motion, get the instant swap. So does the open mobile menu
 * (its toggle is the only one on phones): on iOS Safari the fade made the frosted sheet's
 * background vanish for a moment.
 */
function switchTheme(theme: Theme): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuOpen = document.querySelector('[data-menu-panel][data-open]') !== null;
  if (reduce || menuOpen || typeof document.startViewTransition !== 'function') {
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
    if (!(e.target instanceof Element) || !e.target.closest('[data-theme-toggle]')) return;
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
