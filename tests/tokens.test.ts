import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { assertContrast } from '../src/contrast';
import { readTokens, resolve } from './tokens';

const pairs = JSON.parse(readFileSync(new URL('../contrast-pairs.json', import.meta.url), 'utf8')).pairs as Array<{
  fg: string;
  bg: string;
  min: number;
  label: string;
}>;

describe('tokens.css', () => {
  const tokens = readTokens();

  it('todo está en @layer ui.tokens', () => {
    const css = readFileSync(new URL('../tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const body = css.replace(/@layer ui\.tokens, ui\.base;/, '').trim();
    expect(body.startsWith('@layer ui.tokens {')).toBe(true);
    expect(body.endsWith('}')).toBe(true);
  });

  it('las fichas de marca existen', () => {
    for (const n of ['--color-primary', '--color-primary-contrast', '--color-focus', '--font-family']) expect(tokens.has(n)).toBe(true);
  });

  it('cada pareja llega a su contraste mínimo', () => {
    const resolved = pairs.map((p) => ({ ...p, fg: resolve(tokens, p.fg), bg: resolve(tokens, p.bg) }));
    expect(assertContrast(resolved)).toEqual([]);
  });

  it('los nombres son por papel, no por valor', () => {
    for (const name of tokens.keys()) expect(name, name).not.toMatch(/(red|green|blue|gray|grey|white|black|\d+px)/);
  });
});
