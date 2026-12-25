// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Inspector } from '../components/Inspector';
import { __resetPreferences, setPreference } from '../content/preferences';
import { makeNode } from '../sim/presets';

describe('inspector in Portuguese', () => {
  beforeEach(() => __resetPreferences());

  it('translates the fields and leaves the terms of the trade', () => {
    setPreference('locale', 'pt-BR');
    const node = makeNode('client', 0, 0);
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    act(() =>
      root.render(
        <Inspector
          node={node}
          stats={undefined}
          selectedCount={1}
          onChange={() => {}}
          onRename={() => {}}
          onDelete={() => {}}
          onFail={() => {}}
          onRecover={() => {}}
        />,
      ),
    );
    expect(host.textContent).toContain('Carga oferecida');
    expect(host.textContent).toContain('Timeout');
    expect(host.textContent).not.toContain('Offered load');
    act(() => root.unmount());
    host.remove();
  });
});
