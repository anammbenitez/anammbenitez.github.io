# Language switch without reload + full componentization
Two independent units: (A) switching ES/EN patches only the text in place, no navigation, no element reload; (B) the UI is fully componentized with reusable primitives, zero visual change.

## Specs
- S1: "Componentiza completamente la aplicación siempre que pueda ser posible."
- S2: "El navbar está cargando con cada actualización de en / es. La página debería cambiar sin recargar los elementos, solo el texto."

## Contract (binding for both tasks)
- Both routes stay (`/` = es, `/en/` = en, static, each SSR'd in its own language). The language links stay real `<a href>` links (works without JS; hreflang kept).
- Client enhancement (A): clicking a language link (not with modifier keys) does NOT navigate. The script fetches the target URL (prefetched on idle and on hover/focus, cached), parses it with DOMParser and patches the live DOM in place from the parsed one: it walks the live `document.body` children and the parsed body children in parallel (ignoring `script` and `astro-dev-toolbar`), and for matching elements syncs the attributes that differ (never `data-astro-*`, never the contents of `astro-island` elements) and for text nodes sets the new text. If the two trees do not match structurally (tag or child count differs) it falls back to a normal navigation to the URL. It also updates `document.documentElement.lang`, `document.title`, `meta[name=description]` and the `og:*` metas, calls `history.pushState` with the target URL, and handles `popstate` (patch to the page for `location.pathname`). Scroll position, focus, the header and every element identity are preserved.
- React islands are not patched by the walker. `EmailReveal` reads its labels from the nearest wrapper `[data-email-labels]` (a JSON string `{reveal,copy,copied,email}` for the current language, which the walker keeps in sync as a normal attribute) on mount and again on a `portfolio:langchange` window event that the swap dispatches after patching; its revealed state is preserved.
- (B) renders that wrapper in `src/components/evidence/Contact.astro` (`<div class="contents" data-email-labels={JSON.stringify(labels)}>` around `EmailReveal`); (A) implements the reading side in `src/components/shared/EmailReveal.tsx`.
- Componentization (B): primitives live in `src/components/ui/`; pages/sections only compose them. No visual change: before/after screenshots at 1440 and 390 must match (report pixel diff).

## Tasks
- T1 (S2) Language swap without reload — worker, surfaces: src/components/shell/**, src/components/shared/**, src/layouts/Base.astro, src/lib/** — commit: pending
- T2 (S1) Componentize — worker, surfaces: src/components/ui/**, story/**, evidence/**, edition/** — commit: pending
- T3 (S1,S2) Verify (build, detect, no-reload proof, visual identity), docs (DESIGN.md components, README), commits — parent — commit: pending

## Log
- L1: "Componentiza completamente la aplicación siempre que pueda ser posible. El navbar está cargando con cada actualización de en / es. La página debería cambiar sin recargar los elementos, solo el texto."
