import { describe, expect, it } from 'vitest';
import { CHALLENGES } from '../sim/challenges';
import { PT_BR } from './pt-BR';

const missing = (texts: readonly string[]) => texts.filter((s) => !(s in PT_BR));

describe('content in Portuguese', () => {
  it('covers every challenge', () => {
    expect(
      missing(CHALLENGES.flatMap((c) => [c.name, c.brief, c.lesson, ...c.hints])),
    ).toEqual([]);
  });
});
