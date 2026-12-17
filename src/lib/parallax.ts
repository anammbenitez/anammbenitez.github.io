/**
 * Scroll parallax in four depth layers, far to near:
 * - the fixed mosaic backdrop drifts slower than the page, across a taller-than-viewport box;
 * - the plate headings (`[data-drift]` with a positive factor) lag a little behind the scroll;
 * - the sheets scroll 1:1;
 * - the label slips and the hero (`[data-drift]` with a negative factor) run ahead of the scroll;
 *   slips also sway a little.
 * On top of that, each plate is "stuck" onto the table as it scrolls into view: the heading sweeps in
 * from the side, the sheet is lowered in perspective, its contents rise at staggered speeds, the slip
 * swings in a beat later and the tape presses down last (`--stick-*`, 0 = lifted, 1 = stuck).
 * Only CSS custom properties are written (`--dy` on `[data-drift]`, `--py`, `--pr` on slips, `--bgy` on
 * the backdrop, `--stick-head|sheet|body|slip|tape` on each plate section); `global.css` turns them into
 * `translate` / `rotate` / `scale` / `opacity` / `filter`. Nothing runs under reduced motion, and without
 * the properties every plate rests in its stuck state.
 */

const SLIP_SELECTOR = '.slip';
const BACKDROP_SELECTOR = '[data-parallax-bg]';
const BACKDROP_RANGE_VH = 18; // must match the backdrop's extra height in Base.astro
const SLIP_FACTOR = 0.12; // > 0: the slip travels faster than the page
const SLIP_MAX = { wide: 110, narrow: 26 }; // px; narrow slips overlap their sheet, keep them close
const SLIP_TILT_DEG = 1.6;
const DRIFT_SELECTOR = '[data-drift]';
const DRIFT_MAX = 140; // px
const STICK_SELECTOR = '.sheet';
const STICK_PROPS = ['--stick-sheet', '--stick-slip', '--stick-tape', '--stick-head', '--stick-body'] as const;
// The stick plays while the plate's top travels from the viewport bottom to this fraction of its height.
const STICK_END_VH = 0.4;

let initialized = false;
let frame = 0;
const offsets = new WeakMap<HTMLElement, number>();
const sticks = new WeakMap<HTMLElement, string>();

const clamp01 = (n: number): number => Math.min(1, Math.max(0, n));
const easeOut = (n: number): number => 1 - (1 - clamp01(n)) ** 2;

function stick(sheet: HTMLElement, viewport: number): void {
  const plate = sheet.closest<HTMLElement>('section');
  const grid = sheet.parentElement; // never transformed, so its top is stable while the sheet moves
  if (!plate || !grid) return;
  const top = grid.getBoundingClientRect().top;
  const progress = clamp01((viewport - top) / (viewport * (1 - STICK_END_VH)));
  const values = [
    easeOut(progress),
    easeOut((progress - 0.25) / 0.75),
    easeOut((progress - 0.7) / 0.3),
    easeOut(progress / 0.45),
    easeOut((progress - 0.12) / 0.6),
  ].map((v) => v.toFixed(3));
  const key = values.join();
  if (sticks.get(plate) === key) return;
  sticks.set(plate, key);
  STICK_PROPS.forEach((prop, i) => plate.style.setProperty(prop, values[i]));
}

/** Offset of `el` from its layout position: `factor` > 0 trails the scroll, < 0 runs ahead of it. */
function layerOffset(el: HTMLElement, viewport: number, factor: number, max: number, min = -max): number | null {
  const rect = el.getBoundingClientRect();
  if (rect.bottom < -viewport || rect.top > 2 * viewport) return null;
  // Layout centre: the measured rect already includes the offset applied last frame.
  const center = rect.top - (offsets.get(el) ?? 0) + rect.height / 2;
  const offset = Math.max(min, Math.min(max, -factor * (center - viewport / 2)));
  offsets.set(el, offset);
  return offset;
}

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

  for (const sheet of document.querySelectorAll<HTMLElement>(STICK_SELECTOR)) stick(sheet, viewport);

  for (const el of document.querySelectorAll<HTMLElement>(DRIFT_SELECTOR)) {
    const factor = Number(el.dataset.drift) || 0;
    // A trailing layer (factor > 0) never drops below its resting place: it would slide over the sheet under it.
    const offset =
      factor > 0 ? layerOffset(el, viewport, factor, 0, -DRIFT_MAX) : layerOffset(el, viewport, factor, DRIFT_MAX);
    if (offset !== null) el.style.setProperty('--dy', `${offset.toFixed(1)}px`);
  }

  const max = wide.matches ? SLIP_MAX.wide : SLIP_MAX.narrow;
  for (const slip of slips) {
    const offset = layerOffset(slip, viewport, -SLIP_FACTOR, max);
    if (offset === null) continue;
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
  for (const el of document.querySelectorAll<HTMLElement>(DRIFT_SELECTOR)) {
    el.style.removeProperty('--dy');
    offsets.delete(el);
  }
  for (const plate of document.querySelectorAll<HTMLElement>('[data-section]')) {
    for (const prop of STICK_PROPS) plate.style.removeProperty(prop);
    sticks.delete(plate);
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
