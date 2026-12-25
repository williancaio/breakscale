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
};
