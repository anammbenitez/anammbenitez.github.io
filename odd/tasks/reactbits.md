# ReactBits components
Add a small, purposeful set of ReactBits components (TS-TW variants, Tailwind) that fit each world. Content stays visible without JS and under prefers-reduced-motion.

## Specs
- S1: "Implementa a este proyecto distintos componentes que consideres interesantes desde reactbits"

## Selection (parent decision)
Frontend (flat printed poster: no glow, no gradients, no soft shadows):
- ScrollFloat: section headings (Proyectos, Experiencia, Stack, Otros títulos, Contacto) float in per character on scroll.
- Magnet: primary CTAs (hero "Proyectos", contact actions) pull gently toward the pointer.
- CurvedLoop: a curved looping band as a divider, text = existing `copy.lens.frontend.tagline`.
- StickerPeel: draggable/peelable authored SVG stickers (petal, volcano) in the "Otros títulos" collage; decorative, aria-hidden.
Backend (terminal):
- DecryptedText: each section's `$ command` line decrypts into place when it enters the viewport; static text without JS.
Refused as off-brand: glow/gradient/glass/WebGL-heavy components (SpotlightCard, GlareHover, StarBorder, ElectricBorder, Noise, Aurora, SplashCursor, ASCIIText), scroll-reveal wrappers that hide content before JS.

## Tasks
- T1 (S1) Install the 5 components via shadcn into src/components/reactbits — parent [done]
- T2 (S1) Frontend integration (ScrollFloat, Magnet, CurvedLoop, StickerPeel + 2 SVG stickers) — worker [done]
- T3 (S1) Backend integration (DecryptedText via CommandReveal) — worker [done]
- T4 (S1) Verify: build OK, detect [], no console errors, no hscroll 320/390/1440 both modes, reduced-motion + no-JS readable (worker), headings opacity 1 on natural scroll [done]

## Log
- L1: "Implementa a este proyecto distintos componentes que consideres interesantes desde reactbits"
