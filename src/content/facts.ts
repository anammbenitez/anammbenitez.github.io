import type { Mode } from './types';

/** Language-independent facts: links and anything that must not be translated. */
export const links = {
  github: 'https://github.com/anammbenitez',
  linkedin: 'https://www.linkedin.com/in/anammbenitez',
  bandlebox: 'https://github.com/anammbenitez/Bandlebox',
} as const;

export const bandleboxStack: Record<Mode, string[]> = {
  frontend: ['Astro', 'React', 'TypeScript', 'Tailwind CSS'],
  backend: ['TypeScript', 'Zustand', 'Vitest', 'Playwright', 'ESLint'],
};

/**
 * The email is never rendered as plain text in the HTML. It is stored reversed and
 * base64-encoded, and only decoded in the browser after a deliberate click.
 * Encoded from the address published on the CV and LinkedIn.
 */
export const encodedEmail = 'bW9jLmxpYW1nQHpldGluZWJtbWFuYQ==';

/** Tech names shown in the decorative strip under the hero (names only, all present in the stack data). */
export const techStrip = {
  frontend: ['React', 'Astro', 'TypeScript', 'Tailwind CSS', 'CSS', 'JavaScript'],
  backend: ['Java', 'Spring Boot', 'Python', 'SQL', 'PostgreSQL', 'Docker', 'Dagster'],
};
