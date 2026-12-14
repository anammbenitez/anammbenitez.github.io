# Portfolio landing — Ana María Marrero Benítez
Astro + React landing with a Frontend/Backend toggle that mutates the whole site.
Sources: CV + LinkedIn PDFs, github.com/anammbenitez. Decisions in `## Log`.

## Specs
- S1: "Presentación con nombre, especialidad (desarrolladora de software fullstack). Quiero que haya un toggle que permita visualizar mi curriculum de frontend y backend y que el front mute con estilos completamente diferentes."
- S2: "Experiencia y/o proyectos realizados"
- S3: "Otros títulos (anatomia patologica etc)."
- S4: "Para el front quiero un estilo creativo y visualmente interesante, para el backend un estilo que pegue con el anterior pero con una estética más como una CLI."
- S5: "Quiero que este proyecto esté creado con astro (https://mcp.docs.astro.build/mcp) y react (https://react.dev/reference/dev-tools/react-devtools-cdt-mcp). Utiliza componentización con buenas prácticas basándote en la documentación."
- S6: "Instala la skill de impecabble y el mcp de reactbits (https://reactbits.dev/) para componentes de front ineresantes, siéntetelibre de usarlos."
- S7: Bilingüe ES/EN (answer to language question).
- S8: "Recomiendame un display de información que facilite a los reclutadores y posibles clientes contactarme pero evite el spam y los ataques de personas que quisieran hacer el mal."
- S9: BandleBox is the star project; RecetariumApp omitted.
- S10: Frontend direction: "Editorial cálida y expresiva".

## Tasks
- T1 (S5,S6) Tooling: Astro+React scaffold, impeccable skill, MCPs (astro-docs, chrome-devtools, shadcn/react-bits) — route inline — commit: a5ee9f7 [done]
- T2 (S5,S7) Foundation: i18n routing, content model es/en, tokens, base layout, mode store + toggle — inline — commit: 3395b99 [done]
- T3 (S1,S2,S3,S4,S10) Frontend view (editorial) with ReactBits pieces — worker gentle-ai-worker — verified by parent (captures 1440/390, console clean, detect clean) [done]
- T4 (S1,S2,S3,S4) Backend view (CLI) — worker gentle-ai-worker — verified by parent [done]
- T5 (S8) Contact block (anti-scrape email reveal, no phone) — in both views; no plain email/phone in dist HTML [done]
- T6 (S1-S10) Verify: build OK, captures es 1440/390 both modes, impeccable detect clean; axe-core 0 violations (es+en, both modes, email revealed) [done]

## Log
- L1: user's original request (see Specs S1-S6, verbatim).
- L2: answers — idioma: Bilingüe ES/EN; contacto: "Recomiendame un display de información que facilite a los reclutadores y posibles clientes contactarme pero evite el spam y los ataques de personas que quisieran hacer el mal."; proyectos: BandleBox estrella, omito Recetarium; vibe: Editorial cálida y expresiva.
