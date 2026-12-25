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
};
