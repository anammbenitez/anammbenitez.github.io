# Portfolio redesign — two worlds, same island
Redesign of both views (frontend poster + backend CLI), keeping the island/two-worlds concept. PRODUCT.md holds product truth.
Branch work in reviewable slices; content only from src/content.

## Specs
- S1: "haz un rediseño de la página manteniendo la coherencia"
- S2: "Los dos mundos (frontend + backend)"
- S3: "Concepto isla + dos mundos" (the thing that must stay coherent / untouched)
- S4: "Se ve poco pulido/profesional" (what is wrong today)

## Tasks
- T1 (S1-S4) PRODUCT.md + surface brief + direction contract — parent inline [done]
- T2 (S1,S2,S3,S4) Frontend world redesign — worker — commit: 7ec0693 [done]
- T3 (S1,S2,S3,S4) Backend world redesign — worker — commit: e58f8d6 [done]
- T4 (S1,S3) Integrate shell/global/tokens — no shared change needed [done]
- T5 (S4) Verify: build OK, detect [], captures 320/390/1440/1920 + en, no console errors, no hscroll [done]

## Log
- L1: "Vale, necesito que me ayudes a poder abrir en local un localhost con el astro dev, para ver la pagina ahora" (earlier request, done: server on :4321)
- L2: "haz un rediseño de la página manteniendo la coherencia"
- L3: answers — alcance: "Los dos mundos (frontend + backend)"; coherencia intocable: "Concepto isla + dos mundos"; problema: "Se ve poco pulido/profesional".
- L4 (parent evidence, captures /tmp/shots-*): FE hero title clipped ("Marrero Ben" cut off); hero text tiny next to huge sun; weak vertical rhythm; body copy small. BE: single narrow column, flat hierarchy, dense stack.toml block.
- L5: correction: the 'clipped hero title' in L4 was the entry animation captured mid-run, not a real defect.
