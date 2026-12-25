import { SHELL } from './shell';
import { SHELL_EXTRA } from './shell-extra';

export const PT_BR: Readonly<Record<string, string>> = { ...SHELL, ...SHELL_EXTRA };
