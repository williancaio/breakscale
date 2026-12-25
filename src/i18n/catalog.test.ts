import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { CHALLENGES } from '../sim/challenges';
import { INCIDENTS } from '../sim/incidents';
import { PRESETS } from '../sim/presets';
import { PT_BR } from './pt-BR';

const SRC = fileURLToPath(new URL('..', import.meta.url));

function sources(dir: string, out: string[] = []): string[] {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'i18n') sources(path, out);
    } else if (/\.tsx?$/.test(e.name) && !e.name.includes('.test.')) out.push(path);
  }
  return out;
}

const unescape = (s: string) =>
  s
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h: string) =>
      String.fromCharCode(parseInt(h, 16)),
    )
    .replace(/\\(['"`\\])/g, '$1');
const squash = (s: string) => s.replace(/\s+/g, ' ');

const code = sources(SRC).map((f) => readFileSync(f, 'utf8'));
// Join 'a ' + 'b' and collapse wrapped JSX text, so a sentence reads whole.
const haystack = squash(
  unescape(code.join('\n').replace(/(['"`])\s*\+\s*\n?\s*\1/g, '')),
);

/* Text that only exists once the data is built. */
const built = new Set<string>();
const collect = (v: unknown) => {
  if (typeof v === 'string') built.add(v);
  else if (Array.isArray(v)) v.forEach(collect);
  else if (v && typeof v === 'object') Object.values(v).forEach(collect);
};
collect([CHALLENGES, INCIDENTS, PRESETS]);

const holes = (s: string) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort();

describe('pt-BR catalog', () => {
  const entries = Object.entries(PT_BR);

  it('keeps every hole', () => {
    expect(entries.filter(([en, pt]) => `${holes(en)}` !== `${holes(pt)}`)).toEqual([]);
  });

  it('uses no em dashes', () => {
    expect(entries.filter(([, pt]) => pt.includes('—'))).toEqual([]);
  });

  it('has no orphan: every key is still English the app can show', () => {
    const orphans = entries
      .map(([en]) => en)
      .filter((en) => !built.has(en) && !haystack.includes(squash(en)));
    expect(orphans).toEqual([]);
  });

  it('translates every literal passed to t()', () => {
    const missing: string[] = [];
    for (const file of code) {
      for (const m of file.matchAll(/\bt\(\s*(['"])((?:\\.|(?!\1)[^\\\n])*)\1/g)) {
        const key = unescape(m[2]);
        if (!(key in PT_BR)) missing.push(key);
      }
    }
    expect(missing).toEqual([]);
  });
});
