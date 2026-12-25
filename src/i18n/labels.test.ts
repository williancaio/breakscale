import { afterEach, describe, expect, it } from 'vitest';
import { __resetPreferences, setPreference } from '../content/preferences';
import { displayAnnotation, displayLabel } from './labels';

afterEach(() => __resetPreferences());

describe('component names on screen', () => {
  it('translates only the default name, never a typed one', () => {
    setPreference('locale', 'pt-BR');
    expect(displayLabel({ kind: 'db', label: 'Meu banco' })).toBe('Meu banco');
    expect(displayLabel({ kind: 'db', label: 'Orders DB' })).toBe('Orders DB');
    expect(displayLabel({ kind: 'db', label: 'Database' })).toBe('Banco de dados');
    expect(displayLabel({ kind: 'client', label: 'Database' })).toBe('Database');
  });

  it('keeps the default name in English', () => {
    setPreference('locale', 'en');
    expect(displayLabel({ kind: 'db', label: 'Database' })).toBe('Database');
  });
});

describe('note and section text on screen', () => {
  it('translates only text the app wrote, never what was typed', () => {
    setPreference('locale', 'pt-BR');
    expect(displayAnnotation('Section')).toBe('Seção');
    expect(displayAnnotation('Answered later')).toBe('Respondido depois');
    // Both are interface words with a translation of their own.
    expect(displayAnnotation('Search')).toBe('Search');
    expect(displayAnnotation('Queue')).toBe('Queue');
  });
});
