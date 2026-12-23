/**
 * Header section navigation.
 *
 * - Click: scrolls so the section's content (name band through the end of the sheet) is centred in
 *   the visible area under the header, or aligned just below it when it is taller than the area.
 * - Scroll spy: marks the link of the section being read with `aria-current="location"`. A click
 *   sets it immediately and the spy stays quiet until the smooth scroll has settled.
 */

const LINK_SELECTOR = 'a[data-section-link]';
const GAP = 16;
let initialized = false;
let lockedUntil = 0;

const links = (): HTMLAnchorElement[] => Array.from(document.querySelectorAll<HTMLAnchorElement>(LINK_SELECTOR));
const idOf = (link: HTMLAnchorElement): string => decodeURIComponent(link.hash.slice(1));
const reduceMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

function headerBottom(): number {
  return document.querySelector('[data-site-header]')?.getBoundingClientRect().bottom ?? 0;
}

/**
 * Document-space top and bottom of what the visitor should see for a section, at rest. The name is measured through
 * its wrapper, which hugs it: `src/lib/parallax.ts` moves the heading itself while the page scrolls.
 */
function contentSpan(section: HTMLElement): { top: number; bottom: number } {
  const first = section.querySelector('h2')?.parentElement ?? section;
  const last = (section.lastElementChild as HTMLElement | null) ?? section;
  return {
    top: first.getBoundingClientRect().top + scrollY,
    bottom: last.getBoundingClientRect().bottom + scrollY,
  };
}

function targetScroll(section: HTMLElement): number {
  const { top, bottom } = contentSpan(section);
  const free = innerHeight - headerBottom();
  const height = bottom - top;
  const slack = height < free - 2 * GAP ? (free - height) / 2 : GAP;
  return Math.max(0, Math.round(top - headerBottom() - slack));
}

let currentId: string | null = null;
let indicatorShown = false;

/**
 * Slides the header's pill under the current section's link. It hides when no section is current
 * (top of the page) and, when it reappears, jumps to its spot first so it fades in instead of
 * sweeping in from the left edge. Inline styles are rewritten on every call because the language
 * swap strips attributes it does not find on the fresh page.
 */
function placeIndicator(): void {
  const pill = document.querySelector<HTMLElement>('[data-nav-indicator]');
  if (!pill) return;
  const link = currentId ? pill.parentElement?.querySelector<HTMLElement>(`a[href="#${CSS.escape(currentId)}"]`) : null;
  if (!link || !link.offsetWidth) {
    pill.style.opacity = '0';
    indicatorShown = false;
    return;
  }
  if (!indicatorShown) pill.style.transition = 'none';
  pill.style.width = `${link.offsetWidth}px`;
  pill.style.transform = `translateX(${link.offsetLeft}px)`;
  pill.style.opacity = '1';
  if (!indicatorShown) {
    void pill.offsetWidth;
    pill.style.transition = '';
  }
  indicatorShown = true;
}

function setCurrent(id: string | null): void {
  currentId = id;
  for (const link of links()) {
    if (id && idOf(link) === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  placeIndicator();
}

/** The section being read: the last one whose name band has passed 40% of the viewport. */
function readingSection(): string | null {
  if (scrollY < 40) return null;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) return lastLinkedId();
  const line = innerHeight * 0.4;
  let current: string | null = null;
  for (const link of links()) {
    const section = document.getElementById(idOf(link));
    if (section && section.getBoundingClientRect().top <= line) current = section.id;
  }
  return current;
}

const lastLinkedId = (): string | null => {
  const all = links().filter((link) => document.getElementById(idOf(link)));
  return all.length ? idOf(all[all.length - 1]) : null;
};

function onClick(e: MouseEvent): void {
  const link = (e.target as Element | null)?.closest<HTMLAnchorElement>(LINK_SELECTOR);
  if (!link || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const section = document.getElementById(idOf(link));
  if (!section) return;

  e.preventDefault();
  setCurrent(section.id);
  lockedUntil = performance.now() + 1500;
  scrollTo({ top: targetScroll(section), behavior: reduceMotion() ? 'instant' : 'smooth' });
  history.replaceState(null, '', `${location.pathname}${location.search}#${section.id}`);
}

export function initSectionNav(): void {
  if (initialized) return;
  initialized = true;

  document.addEventListener('click', onClick);

  let frame = 0;
  const update = (): void => {
    frame = 0;
    if (performance.now() < lockedUntil) return;
    setCurrent(readingSection());
  };
  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  // The language swap resyncs attributes from the other page, which drops aria-current.
  addEventListener('portfolio:langchange', schedule);
  // ...and drops the pill's inline style, so put it back in the same task, before anything paints.
  addEventListener('portfolio:langchange', placeIndicator);
  void document.fonts?.ready.then(placeIndicator);
  // The lock ends as soon as the smooth scroll stops (or after its 1.5 s ceiling).
  addEventListener('scrollend', () => {
    lockedUntil = 0;
    schedule();
  });

  const id = decodeURIComponent(location.hash.slice(1));
  const initial = links().some((link) => idOf(link) === id) ? document.getElementById(id) : null;
  if (initial) {
    // Re-centre after fonts and islands settle; the browser's own anchor jump ignores the centring.
    addEventListener('load', () => scrollTo({ top: targetScroll(initial), behavior: 'instant' }), { once: true });
  }
  schedule();
}
