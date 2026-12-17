> Superseded in part: the island palette named below was replaced by the user's palette (see odd/tasks/tailwind-palette.md); styling is Tailwind-only.

# Portfolio design direction (contract for T3 and T4)

One island, two worlds. Raw palette (see `src/styles/tokens.css`): sol (sun yellow), lava, bougainvillea, atlantic, basalt, sand.
Frontend = the island by daylight. Backend = the same island underground (lava tube). The two worlds must feel like siblings
(same palette, same names, same header mark, same copy) but be unmistakably different at first glance.

Use semantic tokens (`--bg --fg --fg-muted --accent --accent-2 --accent-3 --line --font-ui --radius`) and `--font-display/--font-body/--font-mono`.
Never hard-code colours that exist as tokens. Both views are always in the HTML; CSS (global.css) shows only the active one via `[data-view]`.
Content comes ONLY from `copy` (src/content) and `links`/`bandleboxStack`/`encodedEmail` (src/content/facts.ts). Do not invent claims, dates, numbers,
testimonials or projects. No stock photos. No new dependencies besides what is installed.

## FRONTEND world — "editorial warm and expressive" (user-pinned)

THESIS: a sun-printed poster for one person. The page IS the colour field; type is the illustration. Refuses the AI default of cream paper + serif display + terracotta, and refuses card grids.
OWN-WORLD: drenched sol-yellow ground, basalt ink, lava / bougainvillea / atlantic as FLAT spot colours (overprint feel, no gradients, no soft shadows, no glass).
Bricolage Grotesque Variable for display at poster scale (use its width/optical-size axes via font-variation-settings), Hanken Grotesk for text.
2px basalt keylines. Authored inline SVG shapes (sun disc, wave, volcano cone, bougainvillea petals) — not icon packs, not emoji.
STORY: "this person cares about what you see AND what you don't". Visitor understands role, sees BandleBox as proof, sees the unusual background (pathological anatomy, philosophy) as an asset, and can contact.
FIRST VIEWPORT: name set huge across two lines ("Ana María" / "Marrero Benítez"), role line, one-sentence lens intro (`copy.lens.frontend.intro` may be shortened by CSS clamp, not rewritten),
a rotating sticker (ReactBits CircularText) overlapping a corner, a ScrollVelocity strip of the stack along the bottom of the viewport, and a primary action (jump to projects). Header toggle already exists.
Sections in order: hero · projects & experience (BandleBox as the hero composition of the page, Bitbox as a secondary entry) · stack · "Otros títulos" (credentials set as a collage of stamps/labels; Anatomía Patológica and Filosofía deserve visual weight, they are a differentiator, not an afterthought) · contact.
ReactBits available in `src/components/reactbits/` (SplitText, ScrollVelocity, CircularText). More can be added with `npx shadcn@latest add @react-bits/<Name>-TS-CSS` (then move files into `src/components/reactbits/`). Use sparingly; one authored motion moment (hero), scroll-velocity strip, hover details. Content must be visible without JS and under `prefers-reduced-motion`.
Hydrate islands with the cheapest directive that works (`client:visible` / `client:idle`); hero title may use `client:load`. Islands sit in a hidden view until shown, so `client:visible` is safe.

## BACKEND world — "CLI, sibling of the frontend" (user: "estética más como una CLI")

THESIS: the same person, read from inside a terminal. A real tool's output, not a movie-hacker costume and not a window with fake traffic-light dots. The page is one continuous terminal session.
OWN-WORLD: basalt-deep ground, sand text, JetBrains Mono Variable everywhere (`--font-mono`), palette as syntax colours: keys in `--accent-3`, strings/values in `--accent`, warnings/prompt marker in `--accent-2`, dim text in `--fg-muted`. Square corners (`--radius`), 1px `--line` rules, box-drawing via characters or borders.
STORY: "this person reads logs, models data, ships migrations". Visitor reads role, stack, the Bitbox ETL migration as a `git log`-style entry, BandleBox's engineering (rules engine, tests, boundaries) as repo output, credentials as a `tree`, and contact.
STRUCTURE: each section is a command + its output: `$ whoami`, `$ cat stack.toml` (or yaml), `$ git log --stat experience/`, `$ ls -l projects/`, `$ tree education/` (+ other qualifications), `$ ./contact --reveal`. Output is formatted with aligned columns (CSS grid/ch units), real copy only.
A tmux/vim-style status line fixed at the bottom with section anchors (`1:whoami 2:stack …`), keyboard-focusable. Blinking block caret on the final prompt. The first command may type itself once (only when motion is allowed; otherwise static). No fake uptime/CPU data. No fabricated commit hashes presented as real; if hashes appear they are decorative and must look obviously like `a1b2c3d`-style placeholders — prefer omitting them.
Content must be fully readable without JS and under `prefers-reduced-motion`.

## Both
- WCAG AA contrast, visible focus (global `:focus-visible` exists), 44px touch targets, responsive from 320px to 1920px, no horizontal scroll.
- Landmarks: each view has ONE `<main>` and NO id on it. `Home.astro` wraps both views in `<div id="main">`, which the skip link targets. Do not touch Home.astro.
- Craft rules: read `.pi/skills/impeccable/reference/craft-floor.md` before editing UI. Refused: eyebrow/kicker labels above headings, section numbers, same-size icon+heading+text card grids, nested cards, gradient text, hard offset shadows, glass-as-decoration, emoji/unicode as icons, side-stripe borders.
- Fonts banned as own-voice: Fraunces, Playfair, Inter, Space Grotesk/Mono, IBM Plex, DM Sans, Instrument Sans, Outfit, etc. Use only the installed ones.
