import { describe, expect, it } from 'vitest';
import { CHALLENGES } from '../sim/challenges';
import { INCIDENTS } from '../sim/incidents';
import { PRESETS } from '../sim/presets';
import { PT_BR } from './pt-BR';

const missing = (texts: readonly string[]) => texts.filter((s) => !(s in PT_BR));

describe('content in Portuguese', () => {
  it('covers every challenge', () => {
    expect(
      missing(CHALLENGES.flatMap((c) => [c.name, c.brief, c.lesson, ...c.hints])),
    ).toEqual([]);
  });

  it('covers every incident', () => {
    expect(
      missing(
        INCIDENTS.flatMap((i) => [
          i.name,
          i.tagline,
          i.simNote,
          ...i.story,
          ...i.captions.map((c) => c.text),
          i.brief.name,
          i.brief.brief,
          i.brief.lesson,
          ...i.brief.hints,
        ]),
      ),
    ).toEqual([]);
  });

  it('covers every ready-made example, its notes and its sections', () => {
    const scenes = [
      ...PRESETS.map((p) => p.topology),
      ...INCIDENTS.map((i) => i.scene),
    ];
    expect(
      missing([
        ...PRESETS.flatMap((p) => [p.name, p.tagline, p.description]),
        ...scenes.flatMap((scene) =>
          (scene.annotations ?? []).map((a) => (a.kind === 'note' ? a.text : a.label)),
        ),
      ]).filter(Boolean),
    ).toEqual([]);
  });
});
