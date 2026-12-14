---
name: Ana María Marrero Benítez, critical edition
description: One page set as a critical edition. Each row pairs the short story on the left with the evidence that proves it on the right.
colors:
  page: "#fbfbf9"
  ink: "#1a1a1a"
  ink-muted: "#4d5560"
  rubric: "#b0261e"
  slate: "#3b5573"
  hairline-strong: "#1a1a1a"
  hairline: "#d6d6cf"
typography:
  title:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.75rem, 6vw, 5.25rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  section-name:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.01em"
  entry-title:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.25
  entry-title-minor:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.15
  contact-lead:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.4vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.15
  standfirst:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.375rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.25
  reading:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.125rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  evidence-title:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  evidence-standfirst:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.375
  evidence-lead:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.8
  evidence-body:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  meta:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.5
  control:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.6
  nav:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.6
  monogram:
    fontFamily: "EB Garamond Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  header-h: "4rem"
  page-pad: "clamp(1.25rem, 5vw, 4rem)"
  row-gap-mobile: "3.5rem"
  column-width: "40rem"
  target-min: "2.75rem"
components:
  section-header:
    textColor: "{colors.ink}"
    typography: "{typography.section-name}"
    padding: "1.25rem 0"
  pane-story:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    padding: "1.75rem 0"
  pane-evidence:
    textColor: "{colors.ink}"
    padding: "1.75rem 0 6.25rem 2.5rem"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
    typography: "{typography.control}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.page}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    typography: "{typography.control}"
    padding: "0 1rem"
    height: "2.75rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
  link-slate:
    textColor: "{colors.slate}"
    height: "2.75rem"
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.nav}"
    padding: "0 0.5rem"
    height: "2.75rem"
  section-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
---

# Design System: Ana María Marrero Benítez, critical edition

## Overview

**Creative North Star: "The Critical Edition"**

One page set as a critical edition of Ana María. Six unnumbered rows (intro, experience, projects, stack, education, contact) each pair a short story with the evidence that backs it. The story is the reading text; the evidence is the apparatus, the notes that prove the claim. Both live on the same light page and share one token set: the evidence is set apart by type role (Hanken Grotesk instead of Garamond), density and a hairline gutter, never by a different ground. There is no toggle, no dark mode and no per-view theming.

Every row opens with a header band: the section name alone in Garamond at 32px, ruled underneath; no numeral or index marks the rows. Below it, from 64rem, the left column carries the story and the right column the evidence with no background of its own. On mobile the columns stack and the evidence folds behind a CSS-only disclosure. The title page spans both columns for the name, role, location and a solid-ink "Contacto" button; its first paragraph carries a rubric drop initial.

Rejected and absent from the build: the earlier aqua poster and terminal look, ReactBits-style extras, cards, shadows, gradients, rounded surfaces, any second colour scheme.

**Key Characteristics:**
- One light ground, one token set; two roles (story, evidence) told apart by type, density and a hairline.
- Structure comes from hairline rules, the header band and whitespace between rows, never from boxes.
- Rubric red marks the drop initial, the selection and the current language underline.
- One left inset: header mark, title-page name, section names and body all start at the same x.
- Slate is the annotator: roles, periods, tagline, links, terms and the focus ring.
- Motion is limited to 150ms colour and chevron transitions and smooth scroll gated by `prefers-reduced-motion`.

## Colors

A restrained edition palette: paper, ink, one red for the drop initial, one slate for everything that annotates. One set lives on `:root` and is consumed through semantic utilities only.

### Primary
- **Rubric** (#b0261e): the drop initial (`text-accent`, its only text use), the selection background, the current-language underline. Never body text, never buttons.

### Secondary
- **Margin Slate** (#3b5573): tagline, roles and periods, evidence terms and links (`text-accent-2`), primary-button hover fill, the focus ring.

### Neutral
- **Page** (#fbfbf9): the ground (`bg-bg`).
- **Page Raised** (#f1f1ec): `--bg-raised` / `bg-raised` is still defined in `src/styles/global.css` but unused; no surface is tinted.
- **Ink** (#1a1a1a): text, the row top rule and the primary button (`text-fg`, `border-fg`, `bg-fg`).
- **Ink Muted** (#4d5560): labels, header links, inactive language (`text-muted`); also the border of the evidence-side email buttons (`border-muted`).
- **Hairline** (#d6d6cf): header band bottom rule, list dividers, the evidence gutter (`border-rule`, `divide-rule`).
- **Line** (#1a1a1a, `border-line`): declared; only the EmailReveal default uses it, which the contact pane overrides.

### Named Rules
**The Rubric Rule.** Red is for the drop initial, the selection and the current-language underline, and nothing else.
**The One Annotator Rule.** Everything that is a note, role, link or term is slate; nothing else takes that colour.

## Typography

**Text Font:** EB Garamond Variable (fallback Iowan Old Style, Georgia, serif), roman and italic, token `font-text`.
**UI Font:** Hanken Grotesk Variable (fallback Helvetica Neue, Arial, sans-serif), token `font-ui`, the page default.

Garamond is the voice of the story; Hanken is the voice of the evidence, labels and controls.

### Hierarchy
- **Title** (500, clamp 2.75rem to 5.25rem = 84px at 1400px+, 0.95, -0.02em, `text-balance`): the name on the title page, one line on desktop.
- **Section name** (500, 2rem, 1, -0.01em): the header band of rows 2 to 6.
- **Entry title** (500, 1.5rem, tight): company and project names, the DAM title. **Minor entry title** (500, 1.25rem, 1.15): "otros títulos".
- **Contact lead** (500, clamp 1.5 to 1.75rem, 1.15, max 22ch).
- **Standfirst** (italic, clamp 1.375 to 1.5rem, 1.25, slate): the story tagline. The evidence tagline is the same italic slate at 1.375rem.
- **Reading** (400, clamp 1.125 to 1.25rem, 1.5; 1.7 in the intro paragraph, 1.4 in lists; max 54ch in the intro): story paragraphs and lists.
- **Evidence title** (600, 1.25rem, snug): credential and contact lead lines in the evidence pane.
- **Evidence lead** (Hanken 400, 1.125rem, 1.8, max 68ch) for the intro evidence; **Evidence body** (Hanken 400, 1rem, relaxed 1.625) for bullets, lists and terms; language rows are 1.125rem.
- **Meta** (Hanken 0.9375rem, 1.5, slate): role, period, place, kind and status in the story pane; the title-page role is sentence case Hanken 1rem, 500, muted, no tracking.
- **Label** (Hanken 600, 0.9375rem, sentence case, no tracking, muted or slate): stack terms, "otros títulos" and "idiomas" headings. The footer line uses the same size at 400, muted. No label is uppercase or tracked, and nothing is below 13px.
- **Text wrap:** `text-wrap: balance` on h1 to h3 and `text-wrap: pretty` on p, li, dt and dd (no widows).
- **Control** (Hanken 600, 1rem): buttons. **Nav** (Hanken 600, 0.875rem): header links, the Contacto link, the disclosure label; the language switch is 0.875rem with 0.08em tracking (a control, not a label).
- **Monogram** (Garamond 500, 1.25rem, 0.14em): AMB.

## Layout

One page of six rows. Each row is a full-width section with a top rule in ink (the first has none) and a hairline-ruled header band. From 64rem (lg) a 4-column grid, `minmax(page-pad,1fr) / 40rem / 40rem / minmax(page-pad,1fr)`, places the story in column 2 and the evidence in column 3; the evidence pane runs to the right edge of the page with no tint, set apart by a continuous 1px left hairline (`border-l border-rule`) that runs unbroken from a row's header rule down to the next row's ink rule. Header mark, title-page name, section names and body share one left inset (80px at 1440). Below 64rem the panes stack with the page padding as the inset.

Rhythm: on mobile space goes between rows (3.5rem, 56px, `mt-14`); from 64rem there is no margin between rows: the bottom whitespace (6.25rem, 100px, `lg:pb-25`) is padding inside the panes so the gutter line stays continuous and no blank strip is left under a column. Inside a row the header band is 1rem to 1.25rem padded and panes 1.75rem (desktop). The title band is exempt and roomier (2.5rem top, 2rem bottom on mobile; 5rem and 3.5rem on desktop, panes 3.5rem). Story measure is 40rem (inner max 40rem, with a right gutter of 3rem and 4rem from xl); evidence is 40rem with a 2.5rem (3.5rem xl) left pad.

Mobile evidence disclosure: a hidden checkbox plus a 44px label ("Ver detalle técnico", `copy.ui.detail`) with an authored SVG chevron that rotates 180° when open; the evidence stays in the DOM and works without JS. From 64rem the control is hidden and the evidence always shows.

Language switch: the ES / EN links are real links (`/` and `/en/`, hreflang kept), but a plain click does not navigate. `src/lib/lang-swap.ts`, wired from `src/components/shell/LangSwitch.astro`, prefetches the other page and patches only the text (and differing attributes) in place, so the header, sections, scroll position and the hydrated email island are never reloaded. If the two trees do not match it falls back to a normal navigation; modifier-clicks and no-JS use the link as is. `EmailReveal` reads its labels from a `[data-email-labels]` wrapper and a `portfolio:langchange` event.

Shared: header 4rem and fixed, page padding `clamp(1.25rem, 5vw, 4rem)`, header and footer content aligned to an 80rem centered measure, `scroll-padding` for the header, `100dvh` minimum. Breakpoints used: 26rem (monogram hides below), 30rem (evidence rows), 40rem (`sm`, 640px) and 64rem (`lg`, 1024px), plus xl (1280px) for gutters.

## Elevation & Depth

Flat. No shadows. Depth is hairline rules only: no tinted or grey column backgrounds; the fixed header (`z-50`) has a bottom hairline.

## Shapes

Square. Buttons have 0 radius and 1px borders. No pills, no cards, no circles, no rounded surfaces. Links are underlined with a 0.2em offset. The chevron is stroked square-cap at 2px.

## Components

**Component architecture.** The UI lives in `src/components/ui/`: 21 content-agnostic primitives (Button, TextLink, Heading, GroupHeading, Paragraph, Standfirst, DropInitial, Meta, MetaLine, InlineList, Entry, RuleList/RuleItem/RuleRow, TermList/Term, Labelled, SectionHeader, Pane, Disclosure) plus `classes.ts` with the shared class fragments. Primitives own every class string and know no content; the story, evidence and edition components only compose them; `Edition.astro` is data-driven from one `rows` array and `Pair.astro` composes SectionHeader, Pane and Disclosure. No class string is written twice: if two components need it, it moves into a primitive or `classes.ts`.

Component to primitive: Primary button = `ui/Button.astro` (`buttonStyles.ink`); Ghost button = `buttonStyles.ghost` in `ui/classes.ts` (handed to the email island as `emailControls`); Section header band = `ui/SectionHeader.astro`; Story and Evidence panes = `ui/Pane.astro` (`kind="text"` / `"apparatus"`); Mobile disclosure = `ui/Disclosure.astro`; Title page = `story/Title.astro` composing Heading, Paragraph, Meta and Button; Links = `ui/TextLink.astro` (`linkStyle` in `classes.ts`); Header link = `shell/SiteHeader.astro` (not a ui primitive); the story and evidence rows use Entry, RuleList/RuleItem/RuleRow, TermList/Term, Labelled and InlineList.

**Header.** Fixed, 4rem, ground colour, bottom hairline. Left: AMB monogram (hidden under 26rem). Section links in Hanken 14px muted (hover ink) from 64rem. Right: on mobile a "Contacto" link, always the ES / EN switch (current one ink with a 2px rubric underline).

**Section header band.** Hairline-ruled bottom; just the section name at 32px Garamond, no numeral.

**Story pane.** Garamond reading text with entry titles, slate meta lines, hairline-divided lists and `dl` rows with an 8rem sentence-case label column.

**Evidence pane.** No background (same ground as the story), a continuous 1px left hairline on desktop from the header rule to the next row's ink rule, and 6.25rem of bottom padding inside the pane (not a margin between rows). Hanken apparatus rows: `divide-y` lists, slate terms in `dl` rows (6rem or 8rem term column from 30rem), no boxes.

**Title page.** The name in Title size on one line, the role in sentence-case muted Hanken (1rem, 500), the location in slate, then the ink "Contacto" button; the story column continues with the slate italic standfirst and the paragraph with a rubric drop initial (3.6em, floated).

**Primary button ("Contacto", project repo link).** Solid ink, 1px ink border, 48px tall, 1.5rem side padding, Hanken 16px semibold, no underline. Hover and keyboard focus fill slate with a 150ms colour transition.

**Email reveal.** The address is not in the HTML; a button reveals it, then a mailto link and Copy (polite `sr-only` status). In the contact evidence both buttons are 44px, 1px muted border, transparent, filling ink on hover.

**Disclosure (mobile).** The evidence pane has a top hairline (`border-t border-rule`) and no tint. CSS-only, 44px label with a chevron; focus ring on the hidden checkbox shows on the label.

**Links.** Slate, underlined, 44px minimum hit area, hover goes to ink.

**Footer.** One closing line: name and location in sentence case, Hanken 0.9375rem muted, over a top ink rule.

## Do's and Don'ts

### Do:
- **Do** keep the six rows in order (intro, experience, projects, stack, education, contact), unnumbered, with the same `id` and `data-section` key.
- **Do** keep one light token set and use only the semantic utilities (`bg-bg`, `text-fg`, `text-muted`, `text-accent`, `text-accent-2`, `border-rule`).
- **Do** tell story from evidence by type (Garamond versus Hanken), density and the hairline gutter.
- **Do** give each row a header band with the section name at 32px.
- **Do** put the space between rows on mobile only (3.5rem); on desktop the spacing is padding inside the panes (6.25rem at the bottom) so the gutter line is continuous, and keep contents inside rows compact.
- **Do** keep labels at 13px or larger, targets at least 44px (`min-h-11`), the focus ring 3px slate with 3px offset.
- **Do** keep the evidence readable without JS (the disclosure is a CSS checkbox).
- **Do** give the title page one solid-ink "Contacto" button (`min-h-12`).
- **Do** keep new text inside the existing DOM structure so the in-place language swap works; both languages must render the same tree.
- **Do** build new UI from the `ui/` primitives and put any shared class string in a primitive or `classes.ts`.

### Don't:
- **Don't** use red for anything other than the drop initial, the selection and the language underline.
- **Don't** add section numbers or index numerals.
- **Don't** add a dark ground, a view toggle, `data-mode`/`data-focus`/`data-pane` theming or per-pane tokens.
- **Don't** add tinted or grey column backgrounds, or leave a blank strip under a column (row spacing is padding inside the panes).
- **Don't** add cards, shadows, gradients, rounded containers, monospace or a terminal costume.
- **Don't** reintroduce the aqua poster look or ReactBits-style extras.
- **Don't** add tracked uppercase eyebrow or kicker labels; labels are sentence case with no letter-spacing.
- **Don't** publish the email address in HTML.
- **Don't** render language-specific structure or extra elements in only one language; a differing tree makes the swap fall back to a full navigation.
- **Don't** write a class string a second time or put content into a `ui/` primitive.

## Open questions
- Palette direction was left open by the user; the current values are the build's, not a confirmed brand palette.
- Drift carried by the build: `--ease-out` is declared in the theme but unused; `--color-line` is only reached by the EmailReveal default, which the contact pane overrides; the language switch and AMB monogram keep letter-spacing (0.08em, 0.14em) as controls/marks; the meta, evidence and reading sizes are many close steps (1rem, 1.125rem, 1.25rem) that could be consolidated.
- Creative North Star name and the anti-reference list are inferred from the surface brief and the build, not confirmed with the user.
