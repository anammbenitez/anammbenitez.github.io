/**
 * Shared class fragments and attribute helpers for the ui primitives.
 * Every class string that more than one component needs lives here, once.
 * Tailwind utilities with semantic tokens only.
 */

/** Garamond reading size shared by story paragraphs, rule lists and term values. */
export const reading = 'font-text text-[clamp(1.125rem,1.5vw,1.25rem)]';
export const readingTight = `${reading} leading-[1.4]`;

/** Slate bold label used by `Term` (dt) and `Labelled`. */
export const labelText = 'font-semibold text-accent-2';

/** `target`/`rel` for links that leave the site. */
export const externalAttrs = (external?: boolean) =>
  external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export const buttonStyles = {
  /** Solid ink call to action. */
  ink: 'inline-flex min-h-12 items-center border border-fg bg-fg px-6 font-ui text-base font-semibold text-bg no-underline transition-colors duration-150 hover:border-accent-2 hover:bg-accent-2 focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-accent-2',
  /** Outlined control (used by the email island). */
  ghost:
    'min-h-11 cursor-pointer border border-muted bg-transparent px-4 font-ui text-base font-semibold text-fg hover:bg-fg hover:text-bg',
} as const;

export const linkStyle =
  'inline-flex min-h-11 items-center text-accent-2 underline [overflow-wrap:anywhere] hover:text-fg';

/** Class map handed to the `EmailReveal` island (it cannot render Astro components). */
export const emailControls = {
  reveal: buttonStyles.ghost,
  revealed: 'inline-flex flex-wrap items-center gap-3',
  address: linkStyle,
  copy: buttonStyles.ghost,
};

export type TermVariant = 'story' | 'table' | 'contact';

/** Class sets of a term/value `dl`, one per variant. Read by `TermList` and `Term`. */
export const termStyles: Record<TermVariant, { list: string; row: string; dt: string; dd: string }> = {
  story: {
    list: 'divide-y divide-rule border-y border-rule',
    row: 'grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6',
    dt: 'pt-1.5 font-ui text-[0.9375rem] font-semibold text-muted',
    dd: readingTight,
  },
  table: {
    list: 'border-y border-rule font-ui text-base leading-relaxed',
    row: 'grid gap-x-4 border-t border-rule py-2 first:border-t-0 min-[30rem]:grid-cols-[8rem_minmax(0,1fr)]',
    dt: labelText,
    dd: '',
  },
  contact: {
    list: 'border-b border-rule font-ui text-base',
    row: 'grid items-center gap-x-4 border-t border-rule min-[30rem]:grid-cols-[6rem_minmax(0,1fr)]',
    dt: labelText,
    dd: '',
  },
};

/** Entry of an `InlineList`: plain text, or `{ num }` for text set with tabular numerals. */
export type InlineItem = string | { num: string } | undefined;
