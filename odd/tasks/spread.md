# Two-column spread (replaces the Frontend/Backend view swap)
One page. Each numbered section is a row with two panes: left = the short story (light reading page), right = the technical evidence (dark apparatus). The header toggle becomes a focus shortcut. Mobile: stacked, evidence collapsible per section.

## Specs
- S1: "Creo que el toggle no funciona igual de bien como yo pensaba y fragmenta demasiado la información. Dame ideas para implementar que suplan esta y mejoren la navegación"
- S2: "C. Doble columna sincronizada" (selected row; "En escritorio, texto a la izquierda y aparato a la derecha, con scroll sincronizado. En móvil, pestañas por sección.")
- S3: "Izquierda: historia corta. Derecha: evidencia técnica"
- S4: "Queda como atajo para enfocar una columna"
- S5: "Apilado con notas plegables"

## Architecture contract (binding for all tasks)
- Sections, in order, one number each (1-6, consecutive): `intro`, `experience`, `projects`, `stack`, `education`, `contact`. Section element: `id="<key>"` and `data-section="<key>"` (unique now; no `fe-`/`be-` prefixes).
- `src/components/edition/Edition.astro` composes six `Pair.astro` rows. `Pair.astro` owns ALL section chrome: row grid, rubric numeral, small-caps label (`copy.sections.*`; none for intro), anchors, the two panes (`data-pane="text"` and `data-pane="apparatus"`), the mobile disclosure for the evidence pane (CSS-only checkbox/label, works without JS, label `copy.ui.detail`), and the two slots `story` and `evidence`.
- Pane content components take `{ copy: Copy }`, render only inner content (no section wrapper, no numeral, no label): `src/components/story/{Intro,Experience,Projects,Stack,Education,Contact}.astro` (left) and `src/components/evidence/{Intro,Experience,Projects,Stack,Education,Contact}.astro` (right).
- Tokens: `[data-pane='text']` = light reading tokens, `[data-pane='apparatus']` = dark apparatus tokens (the values now under `[data-mode='frontend']` / `[data-mode='backend']`). `data-mode` is retired.
- Focus shortcut: `data-focus="both|frontend|backend"` on `<html>` (default both; `?mode=` query and localStorage still accepted). `frontend` = story pane only (full width), `backend` = evidence pane only. Header control = two buttons, each `aria-pressed` when its pane is visible; clicking the visible one when both are shown hides it; the last visible one cannot be hidden. Desktop only (>= 64rem); on mobile the control is hidden and each section's disclosure replaces it.
- Header: AMB mark, section links (`copy.sections.*`, desktop), the focus control (desktop), language switch. A "Contacto" button stays in the intro of both panes' first row.
- Content mapping (real copy only, nothing invented):
  - intro: story = name, role, location, `lens.frontend.tagline` + `lens.frontend.intro` + "Contacto" button, margin links; evidence = `lens.backend.tagline` + `lens.backend.intro`.
  - experience: story = Bitbox company, role, period, place, `summary`; evidence = the 4 `bullets`.
  - projects: story = BandleBox `summary.frontend` + `highlights.frontend`, repo button, kind/status; evidence = `summary.backend` + `highlights.backend` + `bandleboxStack.backend`.
  - stack: story = `lens.frontend.skills`; evidence = `lens.backend.skills` groups.
  - education: story = "otros títulos" (anatomía, filosofía) as the background story + DAM as lead; evidence = formal list (DAM, bachillerato, other titles with institution/period/note) + `languages`.
  - contact: story = `contact.lead.frontend` + note; evidence = links + EmailReveal.
- No animation beyond hover/focus and the 250ms crossfade. 44px targets, AA, one `<main>`, content readable without JS.

## Revision 1 (supersedes the focus shortcut and the dark pane)
- S6: "creo que el toggle no cumple una funcion muy util. eliminalo y hazlo en dos columnas pero que sean esteticamente coherentes con el estilo de la pagina actual"
- Decision (parent): the focus toggle is removed entirely (no `data-focus`, no `?mode=`, no storage, no `mode.ts`). Both columns always show on >= 64rem. They share ONE ground and token set (the light reading page): the evidence column is distinguished by type roles, density, a `bg-raised` tint and a hairline gutter, not by a dark ground. Mobile keeps stacked with the collapsible evidence disclosure. Header = AMB mark, section links, language switch.
- Supersedes: contract lines about `data-pane` tokens, the focus shortcut, and the backend-only numeral/label duplication.

## Revision 2 (density and section legibility)
- S7: "no me gusta que se deja demasiado espacio en algunas secciones y de un vistazo s dificl interpretar las secciones"
- Evidence (parent, full-page capture at 1440): page is 3850px tall; the right pane is mostly empty in intro, experience and projects; row padding is very large; each section is identified only by a 13px label next to the numeral while the dominant text is the entry title; the two panes do not start or end on a common line.
- Decision: a clear section header band per row (rubric numeral + section name at about 1.75-2rem, ruled), the title page spans both columns for the name, vertical rhythm tightened, entry titles smaller than section names, panes top-aligned on the header rule.

## Revision 3 (hero)
- S8: "que el hero tenga mas presencia, pero tampoco sea gigante. Que tenga sensacion de espacio y no tanto texto junto, pero mantenga la linea por la que va la pagina"
- Decision: the title band gets generous air (name about 4-5.5rem, role/location and the two-column block separated by clear gaps, narrower intro measure, numeral aligned to the name); the hero is exempt from the tightened row rhythm. Folded into T6.

## Revision 4 (space between sections)
- S9: "Añade más margenes/padding entre secciones, así es visualmente más limpio"
- Decision: space goes BETWEEN rows (about 5-7rem desktop, 3.5-4.5rem mobile, equal above every row), content inside rows stays compact and balanced (pane ratio >= 55%); page-height target relaxed to <= ~3400px. Folded into T6.

## Revision 5 (finish review fixes, disposition fix)
Reviewer verdict: `.impeccable/review/verdict.md`. Apply: (1) mobile navigation, (2) disclosure indicator, (3) no duplicated facts across panes (anatomía/filosofía and the DAM lead stay in the story pane; each fact once), (4) drop initial, (5) one common left inset, (6) minimal closing footer, (7) trim empty tint under the evidence content. (8) DESIGN.md refresh is done by the parent after this batch.

## Tasks
- T1 (S1-S5) Foundation: tokens, focus state, Pair/Edition, stubs for the 12 pane components, header nav + focus control, ui strings — worker — commit: pending
- T2 (S2,S3) Story (left) pane components — worker, src/components/story/** — commit: pending
- T3 (S2,S3) Evidence (right) pane components — worker, src/components/evidence/** — commit: pending
- T5 (S6) Remove the toggle and unify the style (light, one token set) — worker — commit: pending
- T6 (S7) Density and section legibility — worker — commit: pending
- T4 (S1-S7) Verify (build, behavior, captures), finish review, DESIGN.md refresh, commits — parent — commit: pending

## Log
- L1: "Creo que el toggle no funciona igual de bien como yo pensaba y fragmenta demasiado la información. Dame ideas para implementar que suplan esta y mejoren la navegación"
- L2: selected row "C. Doble columna sincronizada" in the alternatives table.
- L3: answers — content: "Izquierda: historia corta. Derecha: evidencia técnica"; toggle: "Queda como atajo para enfocar una columna"; mobile: "Apilado con notas plegables".
- L4: "creo que el toggle no cumple una funcion muy util. eliminalo y hazlo en dos columnas pero que sean esteticamente coherentes con el estilo de la pagina actual"
- L5: "no me gusta que se deja demasiado espacio en algunas secciones y de un vistazo s dificl interpretar las secciones" (with a screenshot of the intro row: right pane empty under a short intro, left pane tall).
- L6: "que el hero tenga mas presencia, pero tampoco sea gigante. Que tenga sensacion de espacio y no tanto texto junto, pero mantenga la linea por la que va la pagina" (screenshot of the title band after T6 started).
- L7: "Añade más margenes/padding entre secciones, así es visualmente más limpio"
- L8: finish review = fix (see Revision 5).
- L9: "Las secciones tienen un número como de indice, me parece que sobra, quitalos." Done: the section numerals (and the numbered-row scheme) are removed; sections are identified by their named header band; `num` prop dropped from Pair/Edition.
