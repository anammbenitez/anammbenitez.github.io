/**
 * ES/EN switch without navigation.
 *
 * The language links stay real `<a href>` links (they work without JS). This module
 * enhances them: it fetches the other language's page, parses it and patches the live
 * DOM in place (text and attributes only), so the header and every element keep their
 * identity, scroll position and focus. If anything does not line up it falls back to a
 * normal navigation.
 */

const LINK_SELECTOR = 'a[data-lang-link]';
/** Top-level nodes that exist only in one of the two trees (scripts, dev tooling). */
const IGNORED_TAGS = new Set(['SCRIPT', 'ASTRO-DEV-TOOLBAR']);

type Op = () => void;

const pages = new Map<string, Promise<string>>();
let initialized = false;
let busy = false;
/** Pathname of the page whose language the live DOM currently shows. */
let currentPath = '';

const samePath = (a: string, b: string): boolean => a.replace(/\/$/, '') === b.replace(/\/$/, '');

/** Fetches a page once per pathname (default HTTP cache); a failed fetch is not cached. */
function load(pathname: string): Promise<string> {
  let page = pages.get(pathname);
  if (!page) {
    page = fetch(pathname).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    });
    page.catch(() => pages.delete(pathname));
    pages.set(pathname, page);
  }
  return page;
}

/** The language link an event target is in, if any (targets can be `document` or `window`). */
const languageLink = (target: EventTarget | null): HTMLAnchorElement | null =>
  target instanceof Element ? target.closest<HTMLAnchorElement>(LINK_SELECTOR) : null;

const prefetch = (link: HTMLAnchorElement): void => {
  if (!samePath(link.pathname, location.pathname)) load(link.pathname).catch(() => {});
};

/** Child nodes that take part in the walk: elements (minus ignored ones) and text. */
function walkable(parent: Node): Node[] {
  return Array.from(parent.childNodes).filter(
    (node) =>
      node.nodeType === Node.TEXT_NODE ||
      (node.nodeType === Node.ELEMENT_NODE && !IGNORED_TAGS.has((node as Element).tagName)),
  );
}

/**
 * Walks both trees in parallel and collects the changes. Returns false on any structural
 * mismatch (nothing has been mutated yet, so the caller can fall back cleanly).
 */
function collect(live: Node, fresh: Node, ops: Op[]): boolean {
  const liveKids = walkable(live);
  const freshKids = walkable(fresh);
  if (liveKids.length !== freshKids.length) return false;

  for (let i = 0; i < liveKids.length; i++) {
    const a = liveKids[i];
    const b = freshKids[i];
    if (a.nodeType !== b.nodeType) return false;

    if (a.nodeType === Node.TEXT_NODE) {
      const text = b.nodeValue;
      if (a.nodeValue !== text) ops.push(() => (a.nodeValue = text));
      continue;
    }

    const elA = a as Element;
    const elB = b as Element;
    if (elA.tagName !== elB.tagName) return false;
    // React islands own their element (hydration rewrites `props`, `ssr`...) and subtree;
    // they read their language from a wrapper attribute instead.
    if (elA.tagName === 'ASTRO-ISLAND') continue;
    syncAttributes(elA, elB, ops);
    if (!collect(elA, elB, ops)) return false;
  }
  return true;
}

/** Queues attribute changes, never touching `data-astro-*` (framework bookkeeping). */
function syncAttributes(live: Element, fresh: Element, ops: Op[]): void {
  const keep = (name: string): boolean => !name.startsWith('data-astro-');
  for (const { name, value } of Array.from(fresh.attributes)) {
    if (keep(name) && live.getAttribute(name) !== value) ops.push(() => live.setAttribute(name, value));
  }
  for (const { name } of Array.from(live.attributes)) {
    if (keep(name) && !fresh.hasAttribute(name)) ops.push(() => live.removeAttribute(name));
  }
}

/** Copies `<title>`, the description and the `og:*` metas from the parsed head. */
function syncHead(doc: Document): void {
  document.documentElement.lang = doc.documentElement.lang;
  document.title = doc.title;
  const selector = 'meta[name="description"], meta[property^="og:"]';
  doc.head.querySelectorAll<HTMLMetaElement>(selector).forEach((meta) => {
    const key = meta.hasAttribute('name') ? 'name' : 'property';
    const live = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${meta.getAttribute(key)}"]`);
    live?.setAttribute('content', meta.content);
  });
}

/** Patches the live page to `pathname`'s language. Returns false when it could not. */
async function patchTo(pathname: string): Promise<boolean> {
  const html = await load(pathname);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const ops: Op[] = [];
  if (!collect(document.body, doc.body, ops)) return false;

  // Text length changes can move the page (scroll anchoring); keep the exact position instead.
  const { scrollX, scrollY } = window;
  ops.forEach((op) => op());
  if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
    window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
  }
  syncHead(doc);
  currentPath = pathname;
  window.dispatchEvent(
    new CustomEvent('portfolio:langchange', {
      detail: { lang: doc.documentElement.lang },
    }),
  );
  return true;
}

const isModified = (e: MouseEvent): boolean => e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;

async function onClick(e: MouseEvent): Promise<void> {
  const link = languageLink(e.target);
  if (!link || e.defaultPrevented || isModified(e)) return;
  if (samePath(link.pathname, location.pathname)) return; // already in this language: keep default

  e.preventDefault();
  if (busy) return;
  busy = true;
  const url = link.pathname + link.search + location.hash; // keep the in-page anchor
  try {
    if (await patchTo(link.pathname)) history.pushState(null, '', url);
    else location.assign(link.href);
  } catch {
    location.assign(link.href);
  } finally {
    busy = false;
  }
}

async function onPopState(): Promise<void> {
  if (samePath(location.pathname, currentPath)) return; // hash-only history entry
  try {
    if (await patchTo(location.pathname)) return;
  } catch {
    // fall through to a real load of the URL we are already at
  }
  location.reload();
}

/** Attaches the language-swap behavior once; calling it again is a no-op. */
export function initLangSwap(): void {
  if (initialized) return;
  initialized = true;
  currentPath = location.pathname;

  document.addEventListener('click', (e) => void onClick(e));
  window.addEventListener('popstate', () => void onPopState());

  const prefetchLink = (e: Event): void => {
    const link = languageLink(e.target);
    if (link) prefetch(link);
  };
  document.addEventListener('pointerenter', prefetchLink, true);
  document.addEventListener('focusin', prefetchLink);

  const idle = (cb: () => void): void =>
    'requestIdleCallback' in window ? void window.requestIdleCallback(cb) : void setTimeout(cb, 200);
  idle(() => document.querySelectorAll<HTMLAnchorElement>(LINK_SELECTOR).forEach(prefetch));
}
