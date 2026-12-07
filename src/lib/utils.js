import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Pick the localized value from a { en, bn } bilingual field.
 * @param {{ en: string, bn: string } | string | undefined} field
 * @param {string} locale
 */
export function pick(field, locale) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[locale] ?? field.en ?? '';
}
