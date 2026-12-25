/**
 * Two languages, with English as the source.
 *
 * The English sentence is the key. A sentence with no entry, including one
 * that changed upstream since it was translated, is shown in English.
 */
import { useMemo } from 'react';
import { getPreferences, usePreference } from '../content/preferences';
import { PT_BR } from './pt-BR';

export { detectLocale, type Locale } from './detect';

export type Vars = Readonly<Record<string, string | number>>;

export function t(en: string, vars?: Vars): string {
  const text =
    getPreferences().locale === 'pt-BR' && Object.hasOwn(PT_BR, en) ? PT_BR[en] : en;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (hole, name: string) =>
    Object.hasOwn(vars, name) ? String(vars[name]) : hole,
  );
}

/**
 * `t` for a component. It subscribes to the language, so the component draws
 * again when it changes, and it is a new function then, so it can sit in the
 * dependencies of a memo that builds text.
 */
export function useT(): typeof t {
  const locale = usePreference('locale');
  return useMemo(() => {
    void locale;
    return (en: string, vars?: Vars) => t(en, vars);
  }, [locale]);
}
