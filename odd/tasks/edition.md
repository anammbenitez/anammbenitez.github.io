# Replacement world: critical edition
Full rebuild of both views as one critical edition (frontend = reading text, backend = apparatus). Direction contract: .impeccable/surfaces/src-pages-index-astro.md (binding). PRODUCT.md holds product truth.

## Specs
- S1: "manteniendo la idea del toggle con frontend y bakcend, rehaz la interfaz manteniendo una coherencia entre frontend y backend pero con información diferente y estilos distintos, que como está ahora no me gusta nada"
- S2: "La maquetación y la estructura" / "Los colores / cómo se aplica la paleta" / "La sensación general" / "Las animaciones y componentes extra" (what the user dislikes in the current build)
- S3: "No, está abierta a cambiar" (palette no longer binding)
- S4: "Cada vista muestra un subconjunto distinto" (different real information per view)
- S5: "Que es una desarrolladora sólida y fiable" (what the recruiter should think)
- S6: "2" (chosen direction: Critical edition)

## Tasks
- T1 (S1,S3,S6) Foundation: EB Garamond, tokens, shell, toggle keeps the section, remove rejected extras — parent — commit: 14a73f0 [done]
- T2 (S1,S2,S4,S5,S6) Frontend reading edition — worker — commit: 0e65783 [done]
- T3 (S1,S2,S4,S5,S6) Backend apparatus — worker — commit: 2ed84a0 [done]
- T4 (S1-S6) Verify (build, detect, AA, captures, reduced-motion/no-JS), finish review, DESIGN.md — parent — commit: pending

## Log
- L1: "manteniendo la idea del toggle con frontend y bakcend, rehaz la interfaz manteniendo una coherencia entre frontend y backend pero con información diferente y estilos distintos, que como está ahora no me gusta nada"
- L2: answers — dislikes: colours, layout, overall feel, animations/extras; palette open; content: each view a different subset; goal: solid and reliable developer.
- L3: chose card 2 (Critical edition) after one re-roll (first hand: specimen rack / elevation-section / ticket wallet; second hand: card+rulebook / critical edition / generative / bitmap).
- L4 (finish review, disposition fix): primary action buried; numbering skipped/inverted within a view; credentials hierarchy inverted; labels ~11px. Applied in one batch: "Contacto" button in each intro, numbering consecutive per view (frontend 1-5, backend 1-6), DAM leads the credentials, labels >= 13px. Parent also raised the toggle border to border-muted (1.76:1 -> 7.5:1 on the dark ground).
