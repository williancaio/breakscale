export type Locale = 'en' | 'pt-BR';

/** The browser's first choice decides: Portuguese of any region, else English. */
export function detectLocale(languages: readonly string[]): Locale {
  return languages[0]?.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en';
}
