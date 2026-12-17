# Portfolio · Ana María Marrero Benítez

Astro 7 + React landing with a **Frontend / Backend toggle** that swaps the whole site between two worlds:

- **Frontend** — a sun-drenched editorial poster (React Bits: SplitText, ScrollVelocity, CircularText).
- **Backend** — the same island underground: a CLI session in monospace, with the palette as syntax colours.

Bilingual (`/` Spanish, `/en/` English). Share a view directly with `?mode=backend` or `?mode=frontend`.

Astro 7 + React + Tailwind CSS 4 portfolio, set as a **critical edition**: one page of six sections (intro, experience, projects, stack, education, contact). Each section is a row with two always-visible columns: on the left the short story (EB Garamond reading text), on the right the technical evidence (Hanken Grotesk apparatus). On mobile the columns stack and the evidence folds behind a per-section disclosure.

Bilingual: `/` Spanish and `/en/` English. Switching language patches only the text in place (no navigation, no element reload; see `src/lib/lang-swap.ts`). Without JavaScript the language links are normal links.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Static build to `./dist/` |
| `npm run preview` | Preview the build |

## Deployment

Published to GitHub Pages at <https://anammbenitez.github.io/> by `.github/workflows/deploy.yml` on every push to `main` (or run it by hand from the Actions tab). `site` in `astro.config.mjs` matches that URL; the repo must stay named `anammbenitez.github.io` to be served at the root. If the site ever moves under a subpath again, set `base` as well (the favicon link already follows `BASE_URL`).

## Structure

```
src/
  content/        typed copy (es.ts, en.ts) + language-independent facts
  i18n/           locale helpers (Astro i18n routing)
  layouts/        Base.astro (document shell, metas, dev-only React DevTools hook)
  lib/            lang-swap.ts: in-place ES/EN text patching, history and prefetch
  components/
    Home.astro    page: skip link, header, edition, footer
    edition/      Edition.astro (data-driven section rows) and Pair.astro (row: header band, two panes)
    story/        left column: one component per section
    evidence/     right column: one component per section
    ui/           reusable primitives (Button, Heading, Entry, RuleList, TermList, Disclosure...); content-agnostic
    shell/        SiteHeader, LangSwitch, SiteFooter
    shared/       EmailReveal (React island)
  styles/         global.css: Tailwind entry, semantic tokens, base layer
odd/              feature specs, task records and the design contract
DESIGN.md         the design system as built (tokens, type ramp, components, rules)
PRODUCT.md        product context and decisions
```

Content lives only in `src/content`. Section components pass content to the `ui/` primitives; the primitives never import copy. All styling is Tailwind utilities on semantic tokens (`bg-bg`, `text-fg`, `text-muted`, `text-accent-2`, `border-rule`...).

## Contact and spam

No phone number or plain-text email in the HTML. The address is stored reversed + base64 and decoded in the browser only after a click (`EmailReveal`), then offered as `mailto:` + copy. LinkedIn and GitHub are the always-visible channels.

## Agent tooling (project-level)

- Skill: `.pi/skills/impeccable` (design review: `npx impeccable detect src/`).
- MCP servers (`.pi/mcp.json`): `astro-docs`, `chrome-devtools` (with React DevTools tools via `react-devtools-cdt-mcp`, dev only) and `shadcn` (React Bits registry, configured in `components.json`).
