# Portfolio · Ana María Marrero Benítez

Astro 7 + React landing with a **Frontend / Backend toggle** that swaps the whole site between two worlds:

- **Frontend** — a sun-drenched editorial poster (React Bits: SplitText, ScrollVelocity, CircularText).
- **Backend** — the same island underground: a CLI session in monospace, with the palette as syntax colours.

Bilingual (`/` Spanish, `/en/` English). Share a view directly with `?mode=backend` or `?mode=frontend`.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Static build to `./dist/` |
| `npm run preview` | Preview the build |

## Structure

```
src/
  content/        typed copy (es.ts, en.ts) + language-independent facts
  i18n/           locale helpers (Astro i18n routing)
  layouts/        Base.astro (pre-paint mode script, dev-only React DevTools hook)
  lib/mode.ts     mode store (data-mode on <html>) + view-transition switch
  components/
    shell/        header, ModeToggle (React island), LangSwitch
    shared/       EmailReveal (React island)
    frontend/     editorial view
    backend/      CLI view
    reactbits/    React Bits components (installed via the shadcn registry)
  styles/         global.css (Tailwind entry: palette, semantic tokens, base), frontend.css + backend.css (@theme keyframes only)
odd/              feature spec, tasks and design contract
```

Content lives only in `src/content`; both views render the same data through a different lens.

## Contact and spam

No phone number or plain-text email in the HTML. The address is stored reversed + base64 and decoded in the browser only after a click (`EmailReveal`), then offered as `mailto:` + copy. LinkedIn and GitHub are the always-visible channels.

## Agent tooling (project-level)

- Skill: `.pi/skills/impeccable` (design review: `npx impeccable detect src/`).
- MCP servers (`.pi/mcp.json`): `astro-docs`, `chrome-devtools` (with React DevTools tools via `react-devtools-cdt-mcp`, dev only) and `shadcn` (React Bits registry, configured in `components.json`).
- Add a React Bits component: `npx shadcn@latest add @react-bits/<Name>-TS-CSS`, then move it into `src/components/reactbits/`.
