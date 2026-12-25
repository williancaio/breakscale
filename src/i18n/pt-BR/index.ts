import { LEFTOVERS } from './leftovers';
import { READOUT } from './readout';
import { PRESET_LABELS } from './preset-labels';
import { PRESET_TEXT } from './presets';
import { INCIDENT_UI } from './incident-ui';
import { INCIDENT_TEXT } from './incidents';
import { CHALLENGE_PLURALS } from './challenge-plurals';
import { CHALLENGE_UI } from './challenge-ui';
import { CHALLENGE_TEXT } from './challenges';
import { BREAKING } from './breaking';
import { CANVAS } from './canvas';
import { INSPECTOR } from './inspector';
import { PLURALS } from './plurals';
import { SHELL } from './shell';
import { SHELL_EXTRA } from './shell-extra';

export const PT_BR: Readonly<Record<string, string>> = {
  ...SHELL,
  ...INSPECTOR,
  ...CANVAS,
  ...PLURALS,
  ...BREAKING,
  ...SHELL_EXTRA,
  ...CHALLENGE_TEXT,
  ...CHALLENGE_UI,
  ...CHALLENGE_PLURALS,
  ...INCIDENT_TEXT,
  ...INCIDENT_UI,
  ...PRESET_TEXT,
  ...PRESET_LABELS,
  ...READOUT,
  ...LEFTOVERS,
};
