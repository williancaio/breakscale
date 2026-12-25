// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { scheduleSentence } from '../components/breakCopy';
import {
  formatCompact,
  formatCount,
  formatElapsed,
  formatGoalMs,
  formatGoalPct,
  formatMs,
  formatPct,
  formatRate,
} from '../components/format';
import { __resetPreferences, setPreference } from '../content/preferences';

const all = () => [
  formatMs(1.5),
  formatMs(12_500),
  formatRate(1.5),
  formatRate(12_500),
  formatPct(0.015),
  formatCompact(1500),
  formatElapsed(90.5),
  formatGoalMs(1500.5),
  formatGoalPct(0.5),
];

describe('numbers in Portuguese', () => {
  beforeEach(() => __resetPreferences());

  it('swaps the separators and nothing else', () => {
    const english = all();
    setPreference('locale', 'pt-BR');
    expect(all()).toEqual(
      english.map((s) => s.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.'))),
    );
    expect(formatCount(12_500)).toBe('12.500');
  });

  it('says a fault schedule in Portuguese', () => {
    setPreference('locale', 'pt-BR');
    const line = scheduleSentence(
      [{ kind: 'slow', nodeId: 'db', atMs: 10_000, factor: 3 } as never],
      { node: () => 'Banco', edge: () => 'link' },
    );
    expect(line.toLowerCase()).toContain('mais lento');
  });
});
