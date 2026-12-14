---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/en/index.astro"]
---

# Surface brief: portfolio home, replacement world (critical edition)

> UPDATE (user, later rounds): the Frontend/Backend toggle was removed. The page is ONE page of numbered section rows with two always-visible columns (left = short story, right = technical evidence) in one light style; see `odd/tasks/spread.md` Revision 1-5 for the binding architecture. Where this brief says "view", "toggle", "Backend dark ground" or "shared keys across views", read it as superseded by that file.
Mode: Experience (portfolio, the work leads). Audience: recruiters and project clients skimming fast. Success: they conclude she is a solid, reliable developer, then contact her.
Binding: Frontend/Backend toggle; coherent siblings with different styles AND a different subset of real information in each view; content only from src/content; email hidden until click; WCAG AA; readable without JS and under reduced motion. Palette and the island concept are NOT binding (user, replacement round). The previous aqua poster + terminal look and its ReactBits extras were rejected: anti-reference, remove their use.
User chose: Critical edition (pick card).

## Direction contract
THESIS: One text, two layers. Frontend is the clean reading edition of Ana María; Backend is the apparatus criticus beneath it: the notes that prove every claim. Refuses the terminal costume, the poster and the portfolio-card template.
OWN-WORLD: Shared system: numbered sections (consecutive within each view), a rubric red used only for numerals and initials, small caps for labels, hairline rules, a margin column. Frontend: white page (#fbfbf9) with ink (#1a1a1a), marginal notes in slate (#3b5573), rubric #b0261e, reading text in EB Garamond, labels in Hanken Grotesk. Backend: the same edition set as the apparatus: ink ground (#14171c), pale text (#e7e5de), rubric lifted to #e0594f, slate lifted to #8fb0d4, dense two-column entries in Hanken Grotesk with tabular numerals, no monospace costume.
STORY: The visitor reads who she is as a text (clear, quiet, authoritative), then flips to the apparatus and finds the evidence behind each paragraph: Bitbox ETL plan, BandleBox rules engine and tests, stack by area, formation. Both views carry the same section keys (data-section), so the toggle keeps the reader in place.
FIRST VIEWPORT: Frontend: title page. Name set large as the title (EB Garamond, roman, tight, never clipped), role as a small-caps subtitle, location in the margin, the intro as paragraph 1 with a rubric drop initial, one marginal note column with the GitHub and LinkedIn links, header with the toggle. Backend: apparatus page. Name small as the running head, a two-column dense list of entries keyed to numbered sections, the first entries (Bitbox, BandleBox) visible without scrolling on desktop.
FORM: critical edition (reading text + apparatus), position 1 in the re-rolled hand (pick card chosen by the user); seed:1222cff1b7d0ef08.
FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Content split (user-confirmed)
Frontend sections: presentación, proyecto (BandleBox interface side), stack de interfaz, otros títulos, contacto.
Backend sections: presentación, experiencia (Bitbox), proyecto (BandleBox engineering side), stack (lenguajes, backend, datos, operaciones, IA), formación, contacto.
Shared keys (data-section): intro, projects, stack, education (frontend 'otros títulos' / backend formación), contact. Section numbers are consecutive within each view (frontend 1-5, backend 1-6); they are not shared across views. Toggling keeps the reader at the same data-section when it exists in the other view.
