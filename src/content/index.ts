import { en } from './en';
import { es } from './es';
import type { Copy, Locale } from './types';

const copies: Record<Locale, Copy> = { es, en };

export const getCopy = (locale: Locale): Copy => copies[locale];
export type { Copy, Locale, Mode } from './types';
