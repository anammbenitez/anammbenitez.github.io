/**
 * Mobile menu: a button in the top-right corner opens a full-screen frosted sheet with the section
 * links, the language switch and the theme toggle.
 *
 * While it is open the page behind is inert and does not scroll. It closes on Escape (focus returns
 * to the button), on a tap on a section link (the section nav does the scrolling) and when the
 * viewport grows to the desktop nav. The open state is kept here, not read back from the DOM: the
 * language swap resets attributes, so it is re-applied on `portfolio:langchange`.
 */

const TOGGLE = 'button[data-menu-toggle]';
const PANEL = '[data-menu-panel]';
const PAGE = '#top, body > footer';

let initialized = false;
let open = false;

const toggle = (): HTMLButtonElement | null => document.querySelector<HTMLButtonElement>(TOGGLE);
const panel = (): HTMLElement | null => document.querySelector<HTMLElement>(PANEL);

/** iOS 26+ lays the open menu out in the document (`global.css`), so it needs the current scroll position. */
function placeInPage(): void {
  if (open) document.documentElement.style.setProperty('--page-y', `${scrollY}px`);
}

function render(): void {
  placeInPage();
  toggle()?.setAttribute('aria-expanded', String(open));
  panel()?.toggleAttribute('data-open', open);
  document.querySelectorAll(PAGE).forEach((el) => el.toggleAttribute('inert', open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
}

function setOpen(next: boolean, { focus }: { focus?: 'panel' | 'toggle' } = {}): void {
  open = next;
  render();
  if (focus === 'panel') panel()?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  if (focus === 'toggle') toggle()?.focus();
}

export function initMenu(): void {
  if (initialized) return;
  initialized = true;

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    if (target?.closest(TOGGLE)) setOpen(!open, { focus: open ? undefined : 'panel' });
    else if (open && target?.closest(`${PANEL} a[data-section-link]`)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.code === 'Escape' && open) setOpen(false, { focus: 'toggle' });
  });
  matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
  addEventListener('scroll', placeInPage, { passive: true });
  addEventListener('portfolio:langchange', render);
}
