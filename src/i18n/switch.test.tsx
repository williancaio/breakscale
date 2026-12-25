// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import App from '../App';
import { __resetPreferences, setPreference } from '../content/preferences';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  __resetPreferences();
  localStorage.clear();
  vi.useFakeTimers();
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
});

const byText = (sel: string, text: string) =>
  [...document.querySelectorAll<HTMLElement>(sel)].find(
    (el) => el.textContent?.trim() === text,
  );

function click(el: Element | null | undefined): void {
  expect(el).toBeTruthy();
  act(() => {
    el!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
}

function openSettings(): void {
  click(document.querySelector('[aria-haspopup="menu"]'));
  act(() => void vi.advanceTimersByTime(50));
  click(
    [...document.querySelectorAll('[role="menuitem"]')].find((el) =>
      el.textContent?.startsWith('Settings'),
    ),
  );
}

describe('language switch', () => {
  it('changes the interface without remounting the canvas', () => {
    openSettings();
    const canvas = document.querySelector('.cv-surface');
    click(byText('[role="radio"]', 'Português'));
    expect(byText('h3', 'Aparência')).toBeTruthy();
    expect(byText('#st-title', 'Configurações')).toBeTruthy();
    expect(document.querySelector('.cv-surface')).toBe(canvas);
    expect(document.documentElement.lang).toBe('pt-BR');
  });

  it('offers the way back in the same words', () => {
    act(() => setPreference('locale', 'pt-BR'));
    act(() => setPreference('locale', 'en'));
    expect(document.documentElement.lang).toBe('en');
  });

  it('shows a note in Portuguese while the design keeps the English text', () => {
    click(document.querySelector('[aria-haspopup="menu"]'));
    act(() => void vi.advanceTimersByTime(50));
    click(
      [...document.querySelectorAll('[role="menuitem"]')].find((el) =>
        el.textContent?.startsWith('Examples'),
      ),
    );
    act(() => void vi.advanceTimersByTime(50));
    click(
      [...document.querySelectorAll('.ex-item')].find((el) =>
        el.textContent?.startsWith('Single server'),
      ),
    );
    act(() => void vi.advanceTimersByTime(500));
    act(() => setPreference('locale', 'pt-BR'));
    act(() => void vi.advanceTimersByTime(1500));
    const notes = () => document.querySelector('.cv-surface')?.textContent ?? '';
    expect(notes()).toContain('Um servidor, um banco.');
    expect(JSON.stringify(localStorage)).not.toContain('Um servidor, um banco.');
  });
});
