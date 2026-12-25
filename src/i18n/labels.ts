import { DEFAULT_LABEL } from '../sim/presets';
import type { NodeKind } from '../sim/types';
import { t } from './index';

/**
 * A component's name as shown. Only the name we gave it is translated: anything
 * the user typed, and every stored value, stays exactly as it is.
 */
export function displayLabel(node: { kind: NodeKind; label: string }): string {
  return node.label === DEFAULT_LABEL[node.kind] ? t(node.label) : node.label;
}
