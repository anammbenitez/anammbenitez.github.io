import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Locale } from '@/content';

export const locales: Locale[] = ['es', 'en'];

export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es');

export const homeUrl = (locale: Locale): string => getRelativeLocaleUrl(locale, '/');
