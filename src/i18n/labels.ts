import { NEW_NOTE_TEXT } from '../components/annotationLayout';
import { INCIDENTS } from '../sim/incidents';
import { DEFAULT_LABEL, PRESETS } from '../sim/presets';
import type { NodeKind } from '../sim/types';
import { t } from './index';

/**
 * A component's name as shown. Only the name we gave it is translated: anything
 * the user typed, and every stored value, stays exactly as it is.
 */
export function displayLabel(node: { kind: NodeKind; label: string }): string {
  return node.label === DEFAULT_LABEL[node.kind] ? t(node.label) : node.label;
}

/* Every note and section text the app itself writes onto a diagram. A set, not
   the catalog: the catalog also holds interface words such as "Search", which a
   reader may well type as a name of their own. */
let stock: ReadonlySet<string> | null = null;

function stockText(): ReadonlySet<string> {
  stock ??= new Set([
    NEW_NOTE_TEXT,
    'Section',
    ...[...PRESETS.map((p) => p.topology), ...INCIDENTS.map((i) => i.scene)].flatMap(
      (scene) =>
        (scene.annotations ?? []).map((a) => (a.kind === 'note' ? a.text : a.label)),
    ),
  ]);
  return stock;
}

/** A note's text or a section's title as drawn. */
export function displayAnnotation(text: string): string {
  return stockText().has(text) ? t(text) : text;
}
