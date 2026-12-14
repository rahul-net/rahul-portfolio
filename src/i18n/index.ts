import { en, type Dictionary } from './en';
import { bn } from './bn';
import type { Locale, LocalizedString } from '../types';

export const dictionaries: Record<Locale, Dictionary> = { en, bn };

export function pick(value: LocalizedString, locale: Locale): string {
  return value[locale];
}
