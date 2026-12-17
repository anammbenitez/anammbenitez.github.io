/**
 * Scroll parallax in three depth layers:
 * - the fixed mosaic backdrop (far) drifts slower than the page, across a taller-than-viewport box;
 * - the sheets (middle) scroll normally;
 * - the label slips (near) run ahead of the scroll and sway a few tenths of a degree.
 * Only CSS custom properties are written (`--py`, `--pr` on slips, `--bgy` on the backdrop);
 * `global.css` turns them into `translate` / `rotate`. Nothing runs under reduced motion.
 */

const SLIP_SELECTOR = '.slip';
const BACKDROP_SELECTOR = '[data-parallax-bg]';
const BACKDROP_RANGE_VH = 12; // must match the backdrop's extra height in Base.astro
const SLIP_FACTOR = 0.055;
const SLIP_MAX = { wide: 56, narrow: 14 }; // px; narrow slips overlap their sheet, keep them close
const SLIP_TILT_DEG = 0.9;

let initialized = false;
let frame = 0;
const offsets = new WeakMap<HTMLElement, number>();

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 1024px)');

function update(): void {
  frame = 0;
  const slips = document.querySelectorAll<HTMLElement>(SLIP_SELECTOR);
  const backdrop = document.querySelector<HTMLElement>(BACKDROP_SELECTOR);
  const viewport = innerHeight;

  if (backdrop) {
    const scrollable = document.documentElement.scrollHeight - viewport;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
    const shift = (0.5 - progress) * 2 * BACKDROP_RANGE_VH * (viewport / 100);
    backdrop.style.setProperty('--bgy', `${shift.toFixed(1)}px`);
  }

  const max = wide.matches ? SLIP_MAX.wide : SLIP_MAX.narrow;
  for (const slip of slips) {
    const rect = slip.getBoundingClientRect();
    if (rect.bottom < -viewport || rect.top > 2 * viewport) continue;
    // Layout centre: the measured rect already includes the offset applied last frame.
    const center = rect.top - (offsets.get(slip) ?? 0) + rect.height / 2;
    const raw = -SLIP_FACTOR * (center - viewport / 2);
    const offset = Math.max(-max, Math.min(max, raw));
    offsets.set(slip, offset);
    slip.style.setProperty('--py', `${offset.toFixed(1)}px`);
    slip.style.setProperty('--pr', `${((offset / max) * SLIP_TILT_DEG).toFixed(2)}deg`);
  }
}

function schedule(): void {
  if (!frame) frame = requestAnimationFrame(update);
}

function clear(): void {
  document.querySelector<HTMLElement>(BACKDROP_SELECTOR)?.style.removeProperty('--bgy');
  for (const slip of document.querySelectorAll<HTMLElement>(SLIP_SELECTOR)) {
    slip.style.removeProperty('--py');
    slip.style.removeProperty('--pr');
    offsets.delete(slip);
  }
}

function sync(): void {
  if (reduceMotion.matches) clear();
  else schedule();
}

export function initParallax(): void {
  if (initialized) return;
  initialized = true;
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('portfolio:langchange', schedule);
  reduceMotion.addEventListener('change', sync);
  wide.addEventListener('change', sync);
  sync();
}
