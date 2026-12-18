/**
 * Liquid glass refraction for elements marked `data-liquid-glass="<name>"`.
 *
 * Chromium can run an SVG filter as a `backdrop-filter`. For every marked element this module
 * builds a displacement map of its rounded shape (the backdrop bends inward along the rim, with a
 * slight per-channel offset for the prismatic fringe Apple's glass has), registers it as an SVG
 * filter and injects one stylesheet rule that applies it. It also feeds the pointer position to the
 * specular sheen (`--lx` / `--ly`).
 *
 * Everything is applied through an injected stylesheet and an SVG appended to <html>, never through
 * attributes or children of <body>, because the ES/EN swap (lang-swap.ts) rewrites attributes of the
 * body tree and requires its structure to match the other page. Other browsers (Firefox, Safari,
 * or where `navigator.userAgentData` is missing) keep the CSS-only frost from `.glass`.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const SELECTOR = '[data-liquid-glass]';
/** Peak displacement at the rim in px, and the channel spread for the colour fringe. */
const MAX_SHIFT = 22;
const CHANNEL_SCALE = [1, 0.93, 0.86];

let initialized = false;
let svg: SVGSVGElement;
let sheet: HTMLStyleElement;
const sizes = new Map<string, { w: number; h: number }>();
const pointer = { x: -1e4, y: -1e4, active: false };

const idOf = (el: Element): string => `lg-${el.getAttribute('data-liquid-glass')}`;
const glasses = (): HTMLElement[] => Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

/** Displacement map of a pill: each pixel encodes the inward push (R = x, G = y) around 128. */
function displacementMap(w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const image = ctx.createImageData(w, h);
  const data = image.data;
  const radius = Math.min(w, h) / 2;
  const bezel = radius;
  const halfX = w / 2 - radius;
  const halfY = h / 2 - radius;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - halfX;
      const qy = Math.abs(py) - halfY;
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const depth = radius - (Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0));
      let dx = 0;
      let dy = 0;
      if (depth > 0 && depth < bezel) {
        const sx = px < 0 ? -1 : 1;
        const sy = py < 0 ? -1 : 1;
        let nx: number;
        let ny: number;
        if (ox > 0 || oy > 0) {
          const len = Math.hypot(ox, oy);
          nx = (ox / len) * sx;
          ny = (oy / len) * sy;
        } else if (qx > qy) {
          nx = sx;
          ny = 0;
        } else {
          nx = 0;
          ny = sy;
        }
        const strength = Math.pow(1 - depth / bezel, 2.2);
        dx = -nx * strength;
        dy = -ny * strength;
      }
      const i = (y * w + x) * 4;
      data[i] = 127.5 + dx * 127;
      data[i + 1] = 127.5 + dy * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

const make = (tag: string, attrs: Record<string, string>): SVGElement => {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  return node;
};

/** (Re)builds the SVG filter of one element for its current size. */
function buildFilter(el: HTMLElement, w: number, h: number): void {
  const id = idOf(el);
  svg.querySelector(`#${id}`)?.remove();
  const url = displacementMap(w, h);
  if (!url) return;

  const filter = make('filter', {
    id,
    filterUnits: 'userSpaceOnUse',
    primitiveUnits: 'userSpaceOnUse',
    x: '0',
    y: '0',
    width: String(w),
    height: String(h),
    'color-interpolation-filters': 'sRGB',
  });
  const image = make('feImage', { href: url, x: '0', y: '0', width: String(w), height: String(h), preserveAspectRatio: 'none', result: 'map' });
  filter.append(image);

  const channels = ['1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'];
  channels.forEach((matrix, index) => {
    filter.append(
      make('feDisplacementMap', {
        in: 'SourceGraphic',
        in2: 'map',
        scale: String(MAX_SHIFT * 2 * CHANNEL_SCALE[index]),
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: `d${index}`,
      }),
      make('feColorMatrix', { in: `d${index}`, type: 'matrix', values: matrix, result: `c${index}` }),
    );
  });
  filter.append(
    make('feBlend', { in: 'c0', in2: 'c1', mode: 'screen', result: 'rg' }),
    make('feBlend', { in: 'rg', in2: 'c2', mode: 'screen' }),
  );
  svg.append(filter);
}

/** Rewrites the injected rules: the refraction filter per element plus the pointer sheen. */
function writeRules(): void {
  const rules: string[] = [];
  for (const el of glasses()) {
    const name = el.getAttribute('data-liquid-glass');
    if (!name || !sizes.has(idOf(el))) continue;
    const rect = el.getBoundingClientRect();
    const vars = pointer.active ? `--lx:${(pointer.x - rect.left).toFixed(0)}px;--ly:${(pointer.y - rect.top).toFixed(0)}px;` : '';
    const filter = `url(#${idOf(el)}) blur(var(--glass-blur, 7px)) saturate(1.8) brightness(1.04)`;
    rules.push(
      `[data-liquid-glass="${name}"]{${vars}-webkit-backdrop-filter:${filter};backdrop-filter:${filter};` +
        'background:linear-gradient(135deg,var(--glass-a,rgb(var(--glass-rgb)/.58)),var(--glass-b,rgb(var(--glass-rgb-b)/.44)));}',
    );
  }
  sheet.textContent = rules.join('\n');
}

function sync(): void {
  for (const el of glasses()) {
    const w = Math.round(el.offsetWidth);
    const h = Math.round(el.offsetHeight);
    const known = sizes.get(idOf(el));
    if (!w || !h || (known && known.w === w && known.h === h)) continue;
    sizes.set(idOf(el), { w, h });
    buildFilter(el, w, h);
  }
  writeRules();
}

export function initLiquidGlass(): void {
  if (initialized) return;
  initialized = true;
  // Firefox parses `url(#id)` in `backdrop-filter` (CSS.supports is true) but drops the whole filter, blur
  // included, so the injected rule left the glass unblurred. Only Chromium renders it, and only Chromium exposes
  // `navigator.userAgentData`; everyone else keeps the CSS-only frost from `.glass`.
  if (!('userAgentData' in navigator) || !CSS.supports('backdrop-filter', 'url(#a) blur(1px)')) return;

  svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.cssText = 'position:absolute;pointer-events:none';
  sheet = document.createElement('style');
  document.head.append(sheet);
  document.documentElement.append(svg);

  const observer = new ResizeObserver(sync);
  glasses().forEach((el) => observer.observe(el));
  sync();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  const schedule = (): void => {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        writeRules();
      });
  };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    schedule();
  });
  document.documentElement.addEventListener('pointerleave', () => {
    pointer.active = false;
    schedule();
  });
  addEventListener('scroll', () => pointer.active && schedule(), { passive: true });
  addEventListener('portfolio:langchange', () => requestAnimationFrame(sync));
}
