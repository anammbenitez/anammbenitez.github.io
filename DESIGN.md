---
name: Ana María Bayona, critical edition
description: One text in two layers. The Frontend is the reading edition; the Backend is the apparatus that proves every claim.
colors:
  page: "#fbfbf9"
  page-raised: "#f1f1ec"
  ink: "#1a1a1a"
  ink-muted: "#4d5560"
  rubric: "#b0261e"
  slate: "#3b5573"
  hairline-strong: "#1a1a1a"
  hairline: "#d6d6cf"
  apparatus-ground: "#14171c"
  apparatus-raised: "#1b1f26"
  apparatus-text: "#e7e5de"
  apparatus-muted: "#a3a8b0"
  rubric-lifted: "#e0594f"
  slate-lifted: "#8fb0d4"
  apparatus-line: "#3a4150"
  apparatus-hairline: "#2a3039"
typography:
  title:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.75rem, 9.5vw, 7rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.01em"
  reading:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.55
  standfirst:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.6vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.25
  numeral:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'onum'"
  credential-lead:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.1
  entry-title:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
  apparatus-body:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(0.95rem, 0.92rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.12em"
  margin-note:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.6
rounded:
  none: "0px"
  sm: "0.125rem"
spacing:
  header-h: "4rem"
  page-pad: "clamp(1.25rem, 5vw, 4rem)"
  section-pad: "clamp(2.5rem, 6vw, 4.5rem)"
  margin-column: "16rem"
  column-gap: "4rem"
  target-min: "2.75rem"
components:
  section-frontend:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    padding: "clamp(2.5rem, 6vw, 4.5rem) 0"
  section-backend:
    backgroundColor: "{colors.apparatus-ground}"
    textColor: "{colors.apparatus-text}"
    padding: "1rem 0 0"
  button-reveal-frontend:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3rem"
  button-reveal-frontend-hover:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.page}"
  button-copy-frontend:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-intro:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-intro-hover:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.page}"
  button-primary-intro-backend:
    backgroundColor: "{colors.apparatus-text}"
    textColor: "{colors.apparatus-ground}"
    rounded: "{rounded.sm}"
    padding: "0 1.5rem"
    height: "3rem"
  button-apparatus:
    backgroundColor: "transparent"
    textColor: "{colors.slate-lifted}"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "2.75rem"
  button-apparatus-hover:
    backgroundColor: "{colors.slate-lifted}"
    textColor: "{colors.apparatus-ground}"
  mode-toggle-option:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    typography: "{typography.control}"
    height: "2.75rem"
  mode-toggle-option-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
  link-slate:
    textColor: "{colors.slate}"
    height: "2.75rem"
  section-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
---

# Design System: Ana María Bayona, critical edition

## Overview

**Creative North Star: "The Critical Edition"**

One text, two layers. The Frontend is the clean reading edition of Ana María: a white page, ink type, quiet and authoritative. The Backend is the *apparatus criticus* beneath it: the same edition set on an ink ground, carrying the notes that prove each claim (Bitbox, BandleBox, stack by area, formation). Both views are modes of one system, switched by `data-mode` on `<html>`; they differ in ground, density, layout and type roles, and share the scaffolding of an edition.

What is shared: numbered sections, consecutive within each view (Frontend 1 to 5: intro, projects, stack, education, contact; Backend 1 to 6: intro, experience, projects, stack, education, contact; the number is a rubric numeral in each section header), rubric red used only for numerals, the drop initial and selection, uppercase tracked labels, hairline rules between sections and entries, slate for marginalia and links, a 44px minimum target (`min-h-11`), and one focus ring (3px slate, 3px offset). Toggling keeps the reader's place through each section's `data-section` key (the nearest later, then earlier, section when the other view lacks it), not through the numbers, which differ between views. The crossfade is 250ms and skipped under reduced motion.

What differs: the Frontend sits on `#fbfbf9`, is sparse, and is read in EB Garamond at 20 to 24px with a 16rem margin column for notes. The Backend sits on `#14171c`, is dense, runs two columns of entries from 64rem, and is set in Hanken Grotesk with tabular numerals; Garamond appears there only for names and entry titles. No monospace, no terminal costume.

Rejected and absent from the build: the earlier aqua poster and terminal look, ReactBits-style extras, cards, shadows, gradients, rounded surfaces.

**Key Characteristics:**
- Rubric red appears only as a number, a drop initial, a selection and an underline on the current language.
- Structure comes from hairline rules and whitespace, never from boxes.
- Two grounds, one scheme: numerals, labels and rules behave the same in both, each view numbered from 1 on its own.
- Each title page carries one solid-ink "Contacto" button that jumps to the contact section.
- Motion is a single 250ms root crossfade and 150ms colour transitions.

## Colors

A restrained edition palette: paper, ink, one red for numbering, one slate for everything that annotates. The Backend re-derives the same four roles on dark, with red and slate lifted for contrast.

### Primary
- **Rubric** (#b0261e; lifted #e0594f in the apparatus): the section numeral (`text-accent`), the Frontend drop initial, text selection background. Never body text, never buttons.

### Secondary
- **Margin Slate** (#3b5573; lifted #8fb0d4): marginal notes, links, the tagline, definition terms and apparatus buttons (`text-accent-2`), reveal-button hover, and the focus ring.

### Neutral
- **Page** (#fbfbf9) and **Apparatus Ground** (#14171c): the view ground (`bg-bg`).
- **Raised** (#f1f1ec / #1b1f26): hover fill of the toggle (`bg-raised`).
- **Ink** (#1a1a1a) and **Apparatus Text** (#e7e5de): body text and strong borders (`text-fg`).
- **Ink Muted** (#4d5560 / #a3a8b0): labels, roles, periods (`text-muted`).
- **Hairline** (#d6d6cf / #2a3039): section and entry rules (`border-rule`, `divide-rule`).
- **Line** (#1a1a1a / #3a4150): the border of the email-reveal copy button (`border-line`). The mode toggle border uses Ink Muted (`border-muted`) instead, so it holds 3:1 on both grounds.

### Named Rules
**The Rubric Rule.** Red is for numerals, the drop initial and the selection, and nothing else.
**The One Annotator Rule.** Everything that is a note, link or term is slate; nothing else takes that colour.

## Typography

**Text Font:** EB Garamond Variable (fallback Iowan Old Style, Georgia, serif), roman and italic, token `font-text`.
**UI Font:** Hanken Grotesk Variable (fallback Helvetica Neue, Arial, sans-serif), token `font-ui`, the page default.

Garamond is the voice of the text; Hanken is the voice of apparatus, labels and controls.

### Hierarchy
- **Title** (500, clamp 2.75 to 7rem, 0.95, -0.02em, max 14ch, `text-balance`): the Frontend name on the title page.
- **Display** (500, clamp 2.25 to 3.5rem, 1, -0.01em): the project name; the contact lead is a similar Garamond line at clamp 2.25 to 4rem.
- **Credential lead** (500, 2rem, 1.1, max 30ch): the lead formation title (DAM) in the Frontend education section. The smaller "otros títulos" group below it is 1.5rem, 1.15, weight 500.
- **Reading** (400, clamp 20 to 24px, 1.55, max 62ch): Frontend paragraphs, lists and the drop-initial paragraph.
- **Standfirst** (italic, clamp 24 to 30px, 1.25, slate, max 34ch): the tagline.
- **Numeral** (30px, oldstyle figures, rubric): Frontend section number. The Backend numeral is Hanken 20px bold, tabular.
- **Entry title** (600, 24px, 1.15): Backend company and project names. The Backend running-head name is 600, clamp 28 to 40px.
- **Apparatus body** (400, clamp 15.2 to 17px, 1.55, max 68ch): Backend text.
- **Label** (600, 13px, 0.12em, uppercase, muted): Frontend section headings, stack terms and the "otros títulos" heading. Backend headings and the intro role and location lines are 13px (0.8125rem), weight 400, `tracking-wide` (0.025em), uppercase. No label in either view is below 13px. The role line under the Frontend title is 15px, 0.12em.
- **Margin note** (15px, 1.5, slate): the margin column.

## Layout

A single text column plus a margin column. Frontend: `max-w-6xl` container, sections as two-column grids from 1024px (`minmax(0,1fr) 16rem`, 4rem gap) with a rubric numeral and label in the margin column; below 1024px the notes stack under the text. Section rhythm is `clamp(2.5rem, 6vw, 4.5rem)` vertical padding with a hairline top rule. Rows of passage and notes sit 3.5rem apart (`mt-14`).

Backend: `max-w-[100rem]` container, an intro of two columns (5fr/7fr) from 64rem, then a two-column grid of entries (3rem column gap, 2rem row gap); the stack section spans both columns. Entries are headed by a numeral and an uppercase label over a hairline.

Shared: header 4rem tall and fixed, page padding `clamp(1.25rem, 5vw, 4rem)`, scroll-padding for the header, `100dvh` minimum. Breakpoints used are 26rem (monogram hides below), 30rem, 40rem (`sm`, 640px) and 64rem (1024px).

## Elevation & Depth

Flat. No shadows exist anywhere in the build; depth is the ground change between views and hairline rules. The only layering is `bg-raised` as a hover fill on the toggle and `z-50` on the fixed header with a bottom hairline.

## Shapes

Square. Frontend buttons and the toggle have 0 radius and 1px borders; the Backend contact buttons use a 2px radius (`rounded-sm`). No pills, no cards, no circles. Links are underlined with a 0.2em offset.

## Components

**Mode toggle.** A two-segment bordered group (`border-muted`) in the header; the active segment inverts to ink on page (`aria-pressed`), hover fills `bg-raised`. 44px tall, minimum 76px (96px from `sm`) wide, Hanken 14px semibold.

**Header.** Fixed, 4rem, ground colour, bottom hairline. Left: AMB monogram in Garamond (hidden under 26rem). Right: mode toggle and language switch (ES / EN, uppercase, tracked; the current one is underlined in rubric, 2px).

**Section (Frontend).** Hairline top rule, a rubric oldstyle numeral and uppercase muted label pinned in the margin column on wide screens, content in the left column, notes in the margin column (Row).

**Section (Backend).** Hairline top rule, 16px top padding, an uppercase 13px label with a bold rubric tabular numeral, entries below. Lists are `divide-y` hairline rows with `py-2`; stack groups are `dl` rows with an 8rem slate term column.

**Title page (Frontend intro).** The name as Title, tracked uppercase role below, the tagline as slate italic Standfirst, and the first paragraph with a rubric drop initial (4.6em, floated), then the primary "Contacto" button; location and GitHub and LinkedIn links sit in the margin column.

**Primary action ("Contacto").** On each title page (the Frontend project section reuses the same style for its link): solid ink button, `bg-fg text-bg`, 1px ink border, 48px tall (`min-h-12`), 1.5rem side padding, Hanken 16px semibold, no underline, anchored to the contact section. Hover goes slate (`accent-2`) with a 150ms colour transition. Frontend corners are square; the Backend one has `rounded-sm` (2px).

**Credentials (Frontend).** Two groups: formation, led by the DAM title at 2rem with institution, period and note in the margin column, then the bachillerato line at reading size; and a smaller "otros títulos" group (uppercase label, then Anatomía and Filosofía at 1.5rem).

**Email reveal.** The address is never in the HTML; a button reveals it, then offers a mailto link and Copy (with a polite `sr-only` status). Frontend: solid ink button (48px) that goes slate on hover, with a ghost copy button that fills ink on hover. Backend: slate outlined buttons that fill slate on hover. Both 44px or taller.

**Links.** Slate, underlined, 44px minimum hit area (`inline-flex min-h-11`), hover returns to ink in the Frontend.

**Skip link.** Fixed top-left, ink on page, slides in on focus.

## Do's and Don'ts

### Do:
- **Do** number sections consecutively within each view (Frontend 1 to 5, Backend 1 to 6) and give each the same `data-section` key in both views; the toggle keeps the reader's place by key, not by number.
- **Do** give each title page one solid-ink primary button (`bg-fg text-bg`, `min-h-12`).
- **Do** keep labels at 13px (0.8125rem) or larger.
- **Do** use only the semantic utilities (`bg-bg`, `text-fg`, `text-muted`, `text-accent`, `text-accent-2`, `border-rule`); colours switch via `data-mode`.
- **Do** separate with hairline rules (`border-rule`) and whitespace.
- **Do** keep targets at least 44px (`min-h-11`) and the focus ring 3px slate with 3px offset.
- **Do** set text in EB Garamond and labels, controls and apparatus in Hanken Grotesk, with tabular numerals in the Backend.
- **Do** gate motion with `prefers-reduced-motion`; the view crossfade is 250ms.

### Don't:
- **Don't** use red for anything other than numerals, the drop initial and selection.
- **Don't** add cards, shadows, gradients, rounded containers, monospace or a terminal costume.
- **Don't** reintroduce the aqua poster look or ReactBits-style extras.
- **Don't** publish the email address in HTML.

## Open questions
- Palette direction was left open by the user (palette is not binding); the current values are the build's, not a confirmed brand palette.
- Contrast of `--line` (#3a4150 on #14171c), still used for the email-reveal copy button border in the Backend, was not verified here and may fall short of 3:1 for a control boundary (the mode toggle was moved off it for that reason).
- Backend labels are weight 400 at 0.025em tracking and Frontend labels 600 at 0.12em; whether that difference is intended is not confirmed.
- Drift carried by the build: labels are uppercase with tracking, not true small caps; the Backend buttons use `rounded-sm` (2px) against an otherwise square system (check against the brief); `--ease-out` is declared in the theme but unused; `src/styles/frontend.css` and `src/styles/backend.css` are comment-only stubs.
- Creative North Star name and the anti-reference list are inferred from the surface brief and the build, not confirmed with the user.
