---
name: Ana María Marrero Benítez, herbarium
description: One page set as a field herbarium. Each section is a pressed-specimen sheet taped onto a pale pearl light table (the holographic mosaic), with the technical evidence on a pastel label slip pinned beside it.
colors:
  paper: "#fdfcff"
  ink: "#2b2540"
  ink-muted: "#565070"
  sage: "#cfe8d5"
  rose: "#ffd3e6"
  lilac: "#dcd3ff"
  butter: "#fff0b8"
  sky: "#d2e8ff"
  violet: "#5b3fd0"
typography:
  hero-name:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(2.75rem, 9vw, 7rem)"
    fontWeight: 350
    lineHeight: 0.95
  plate-name:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(2.4rem, 9vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.95
  role:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(1.5rem, 3vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    fontStyle: italic
  sheet-lead:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.125rem)"
    fontWeight: 450
    lineHeight: 1.25
  contact-lead:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.05
  entry-title:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
  marquee:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(1.75rem, 5vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1
    fontStyle: italic
  wordmark:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(7rem, 26vw, 20rem)"
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: "Onest Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  slip-body:
    fontFamily: "Onest Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Onest Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: "Onest Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
  control:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  pill: "9999px"
  none: "0px"
spacing:
  header-h: "4rem"
  page-pad: "clamp(1.25rem, 5vw, 4rem)"
  container: "80rem"
  target-min: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    typography: "{typography.control}"
    padding: "0 1.75rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    typography: "{typography.control}"
    padding: "0 1.5rem"
    height: "3rem"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "3rem"
  slip-butter:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    padding: "2rem"
  slip-rose:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.ink}"
    padding: "2rem"
  language-current:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

# Design System: Ana María Marrero Benítez, herbarium

## Overview

**North Star: "The Pressed Specimen".** A field herbarium. Each section is a sheet of pale paper taped (washi tape) onto a light table, the fixed ReactBits `HoloMosaic` in a calm pearl-pastel setting. The short story reads on the sheet; the technical evidence sits on a pastel label slip pinned beside it, overlapping the sheet and set slightly off-square. Sheets and slips alternate sides and overlap, so the page reads as a collage, never a grid of equal cards.

**Key characteristics:**
- Cool paper and aubergine ink; one wash for every evidence slip (rose; butter only for the contact slip); violet only for links, focus and the idle-wave colour of the name.
- Literata (variable weight and optical size) for names and leads, Onest for reading.
- Mosaic is ground only: small text never sits on it, only large display type does.
- Two ReactBits moments: the name that gains weight near the pointer (VariableProximity) and the butter stack strip that reacts to scroll velocity (ScrollVelocity); both freeze under reduced motion.

## Colors

- **Paper** `#fdfcff`: sheets, header, chips. **Ink** `#2b2540`: all text and outlines.
- **Rose** (evidence slips), **Butter** (contact slip, stack strip, tape), **Lilac** (current language, button hover): text on them is always ink. Sage and sky are defined but unused.
- **Violet** `#5b3fd0`: focus ring, links, name highlight.
- The mosaic itself is `pearl` spectrum, intensity ≈0.65, saturation ≈0.6, `dpr={1}`: it must read pale pastel, never rainbow-saturated.

## Typography

Literata for display: weights 350 (hero name at rest) to 850 (near the pointer), 600 for plate names, italic for the role and the strip. Onest 1.0625–1.125rem for reading, measure ≤ 62ch. Headings balance their wrapping.

## Layout

Per section: a transparent plate-name band over the mosaic, then a 12-column row in an 80rem container: sheet (8 cols) and slip (5 cols, overlapping the sheet, pushed down) swap sides on alternate sections. Mobile stacks sheet then slip overlapping it by 1.5rem. The header is a floating liquid-glass pill, centred at the top; the hero is a full-height window on the mosaic ending in the butter strip; the footer is a giant `AMB` on the mosaic.

## Elevation & Depth

Paper lift only: a hairline plus a soft long shadow under sheets and slips. Only the tape strip is rotated (about 2°); sheets and slips stay square so text is never skewed. Glass is reserved for the floating header (`.glass`: frosted backdrop, bright rim, wash ≥58% opaque so ink stays legible); nowhere else.

## Shapes

Pills for buttons, language switch and the location chip; everything else is square paper. Washi tape is a translucent pastel strip with dashed edges.

## Components

- **Plate** (`plate/Plate.astro`): name band, sheet with one tape strip, slip. Props `section`, `label`, `slip`, `flip`.
- **Hero** (`sections/Hero.astro`): `HeroName` island, role, location chip, `.btn`, strip.
- **Buttons**: `.btn` solid ink (hover lilac); `.btn-line` outlined.
- **Header / language switch**: current language is a lilac pill; links stay real `<a href>` for the in-place language swap.
- **Email reveal**: the address is never in the HTML.

## Do's and Don'ts

Do: keep the six sections in order with the same `id` and `data-section`; keep ES and EN DOM structure identical; mount the mosaic once in `Base.astro`; check contrast of ink on every slip.

Don't: put small text on the mosaic; use glass anywhere but the header; use more than ±1° rotation; add gradient text, glass, glyph icons, kickers or section numbers; edit `HoloMosaic.jsx`; publish the email.

## Open questions

- The mosaic builds its tiles over a short intro; headless captures need real time and software GL to show it.
- No photo, BandleBox screenshots or testimonials exist; none were invented.
