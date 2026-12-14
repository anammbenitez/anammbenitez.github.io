# Tailwind migration + new palette
All styling moves to Tailwind CSS (v4, Vite plugin). The island palette is replaced by the user's palette. Concept (island, two worlds) unchanged.

## Specs
- S1: "Implementa todo el css en tailwind."
- S2: "Aqui te paso la paleta de colores que quiero utilizar." (lavender-blush, bubblegum-pink, coffee-bean, graphite, pearl-aqua, shades 50-950; full JSON in src/styles/global.css `@theme`)

## Tasks
- T1 (S1,S2) Foundation: Tailwind v4 + palette + shell/shared — parent — commit: see git log "add Tailwind v4" [done]
- T2 (S1,S2) Frontend world to Tailwind with the palette — worker [done]
- T3 (S1,S2) Backend world to Tailwind with the palette — worker [done]
- T4 (S1,S2) Verify: build OK, detect [], no leftover CSS, Chromium 1440/390/320+en no hscroll/console errors, email reveal OK [done]

## Role mapping (design decision, parent)
Island meaning kept: pearl-aqua = Atlantic, bubblegum-pink = lava sun, graphite = basalt, lavender-blush = sand, coffee-bean = volcanic earth.
Semantic tokens (utilities `bg-bg text-fg border-line text-accent text-accent-2 text-accent-3 bg-raised text-muted`) switch by `data-mode`:
- frontend (daylight poster): bg pearl-aqua-300, raised pearl-aqua-200, fg graphite-950, muted graphite-800, accent bubblegum-pink-500, accent-2 coffee-bean-600, accent-3 lavender-blush-200, line graphite-950.
- backend (underground CLI): bg graphite-950, raised graphite-900, fg lavender-blush-100, muted graphite-300, accent (values) pearl-aqua-400, accent-2 (prompt) bubblegum-pink-300, accent-3 (keys) lavender-blush-300, line graphite-700.
Text on a bubblegum-pink fill must use shade 600+ or ink to reach AA; check every pair.

## Log
- L1: "Implementa todo el css en tailwind. Aqui te paso la paleta de colores que quiero utilizar." + palette JSON (lavender-blush, bubblegum-pink, coffee-bean, graphite, pearl-aqua, 50-950).
