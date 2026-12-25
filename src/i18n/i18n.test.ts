// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  __resetPreferences,
  getPreferences,
  setPreference,
} from '../content/preferences';
import { detectLocale, t } from './index';

beforeEach(() => __resetPreferences());
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('detectLocale', () => {
  it('follows the first language the browser lists', () => {
    expect(detectLocale(['pt-PT', 'en'])).toBe('pt-BR');
    expect(detectLocale(['en-US', 'pt-BR'])).toBe('en');
    expect(detectLocale([])).toBe('en');
  });
});

describe('t', () => {
  it('returns the English, with its holes filled, when untranslated', () => {
    setPreference('locale', 'pt-BR');
    expect(t('frase sem tradução {n}', { n: 2 })).toBe('frase sem tradução 2');
    expect(t('keeps {unknown}')).toBe('keeps {unknown}');
  });
});

describe('stored locale', () => {
  async function loadWith(stored: string | null, languages: string[]) {
    vi.stubGlobal('navigator', { languages });
    if (stored) localStorage.setItem('breakscale.preferences.v1', stored);
    vi.resetModules();
    const fresh = await import('../content/preferences');
    return fresh.getPreferences().locale;
  }

  it('detects when nothing is stored', async () => {
    expect(await loadWith(null, ['pt-BR'])).toBe('pt-BR');
  });
  it('detects when the stored value is garbage', async () => {
    expect(await loadWith('{"locale":"xx"}', ['pt-BR'])).toBe('pt-BR');
  });
  it('keeps the reader choice over the browser', async () => {
    expect(await loadWith('{"locale":"en"}', ['pt-BR'])).toBe('en');
  });
  it('starts in the test environment in English', () => {
    expect(getPreferences().locale).toBe('en');
  });
});
