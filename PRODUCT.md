# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters and people hiring for projects ("reclutadores y de proyectos", per the contact copy). They arrive from a CV or LinkedIn link, skim fast, and want to know: what role, what stack, what proof, how to reach her. Secondary: peers reading the open-source project.

## Product Purpose
Personal portfolio of Ana María Marrero Benítez, fullstack software developer in Canarias, newly graduated (DAM, 2024–2026). It presents her CV as two lenses (Frontend / Backend) over the same person, and makes contact easy without exposing her email to scrapers. Success: a visitor understands her role and proof in under a minute and contacts her; the recruiter should conclude she is a solid, reliable developer (user-confirmed).

## Positioning
Same person, two readings: "what you see and what you don't". A frontend world and a backend world that mutate the whole site from one toggle, plus an unusual background (pathological anatomy, philosophy) presented as an asset.

## Operating Context
Static Astro 7 + React site, bilingual (`/` ES, `/en/` EN), view shareable via `?mode=frontend|backend`. Linked from CV and LinkedIn. Content lives only in `src/content` (es.ts, en.ts, facts.ts).

## Capabilities and Constraints
- Frontend/Backend toggle swaps the whole site (data-mode on html, view transition). Both views are always in the HTML.
- Email is never plain in HTML: stored reversed and base64, revealed on click. No phone.
- Content must be readable without JS and under prefers-reduced-motion.
- No invented claims, dates, numbers, testimonials or projects. BandleBox is the star project; Bitbox internship is the experience entry. RecetariumApp omitted on purpose.
- Stack installed: Astro 7, React, Tailwind CSS 4 (@tailwindcss/vite), GSAP, motion, ReactBits components (SplitText, ScrollVelocity, CircularText). All styling is Tailwind utilities; the only non-utility CSS is `src/styles/global.css` (theme, tokens, base) and `@theme` keyframes in `frontend.css` / `backend.css`.

## Brand Commitments
- Concept (user-confirmed, binding for the redesign): one island, two worlds. Frontend = the island by daylight, backend = the same island underground (a lava tube / CLI). The worlds must read as siblings.
- Name: Ana María Marrero Benítez. Canarias identity.
- Layout (user-confirmed, replaces the earlier view toggle): ONE page; each section is a sheet with the short story and a pinned slip with the technical evidence. There is no Frontend/Backend toggle. On mobile both stack and stay visible (no disclosure).
- Look (user, round 4): field-herbarium sheets and label slips, light and pastel, on the ReactBits HoloMosaic kept as fixed background in pearl-pastel colours; playful and youthful but legible and professional; ReactBits VariableProximity (name) and ScrollVelocity (stack strip) in use. The optical-plates look (cobalt, acid, magenta, wide type) was rejected.
- Palette is NOT binding any more (user, replacement round): the earlier user palette (lavender-blush, bubblegum-pink, coffee-bean, graphite, pearl-aqua) and the island/sun concept may be dropped.
- The current built look (aqua poster with red sun + terminal CLI + ReactBits extras) was rejected by the user ("no me gusta nada": colours, layout, overall feel, animations). It is an anti-reference, not a base.

## Evidence on Hand
Real content in `src/content/*.ts`; links to GitHub (anammbenitez), LinkedIn, BandleBox repo. No screenshots of BandleBox, no testimonials, no photo of her in the repo. Do not fabricate any.

## Content Split Between Columns (user-confirmed)
Left column (short story): identity, role, location, interface-side intro, Bitbox summary, BandleBox interface side, interface stack, the DAM and the other qualifications (anatomía patológica, filosofía), contact lead. Right column (technical evidence): data/engineering intro, Bitbox bullets, BandleBox engineering side and stack, backend/data/operations stack, bachillerato and languages, links and email. Each fact appears once; no invention.

## Product Principles
1. Proof before polish: BandleBox and the Bitbox ETL plan are the evidence; the design serves them.
2. Two worlds, one person: differences in form, never in facts.
3. Hiring-manager speed: role, proof and contact are reachable without effort.
4. Her background is an asset, not a footnote.
5. Safe to publish: nothing exposes contact data to scrapers.

## Accessibility & Inclusion
WCAG AA contrast, visible focus, 44px touch targets, responsive 320–1920px, bilingual, reduced-motion safe (established in the original design contract, `odd/portfolio-design.md`).
