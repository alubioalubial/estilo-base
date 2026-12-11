import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readTokens } from './tokens';

const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const base = read('base.css');
const tokensCss = read('tokens.css');

/** Declaraciones `propiedad: valor` de una hoja, con el selector. */
function declarations(css: string): Array<{ selector: string; prop: string; value: string }> {
  const out: Array<{ selector: string; prop: string; value: string }> = [];
  for (const block of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = block[1]!.trim();
    for (const d of block[2]!.split(';')) {
      const i = d.indexOf(':');
      if (i < 0) continue;
      out.push({ selector, prop: d.slice(0, i).trim(), value: d.slice(i + 1).trim() });
    }
  }
  return out;
}

/** Propiedades que deben usar fichas (las mismas familias que las comprobaciones C1–C8 de las apps). */
const TOKEN_PROPS =
  /^(color|background(-color)?|border(-(top|right|bottom|left))?(-(color|width|radius))?|border-radius|outline(-offset)?|font-size|font-weight|line-height|letter-spacing|padding(-\w+)?|margin(-\w+)?|gap|row-gap|column-gap|box-shadow|opacity|z-index|top|right|bottom|left|inset)$/;

/** Literales que no se admiten: colores, longitudes y números sueltos (salvo 0 y el `-1 *` de un calc). */
function literals(value: string): string[] {
  const v = value.replace(/url\([^)]*\)/g, '').replace(/var\([^)]*\)/g, 'V').replace(/calc\(-1 \* V\)/g, 'V');
  const found: string[] = [];
  for (const m of v.matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi)) found.push(m[0]);
  for (const m of v.matchAll(/(?<![\w-])-?\d*\.?\d+(px|rem|em)\b/g)) found.push(m[0]);
  for (const m of v.matchAll(/(?<![\w.%-])-?\d*\.?\d+(?![\w.%])/g)) if (m[0] !== '0') found.push(m[0]);
  return found;
}

describe('base.css', () => {
  it('todo está en @layer ui.base', () => {
    const body = base.replace(/@layer ui\.tokens, ui\.base;/, '').trim();
    expect(body.startsWith('@layer ui.base {')).toBe(true);
    expect(body.endsWith('}')).toBe(true);
  });

  it('no tiene valores escritos a mano: solo fichas', () => {
    const bad = declarations(base)
      .filter((d) => TOKEN_PROPS.test(d.prop))
      .flatMap((d) => literals(d.value).map((l) => `${d.selector} { ${d.prop}: ${d.value} } → ${l}`));
    expect(bad).toEqual([]);
  });

  it('cada var(--x) usada está definida en tokens.css o es una variable de disposición', () => {
    const tokens = readTokens();
    const layout = new Set(['--page-head-top', '--sheet-page-top']);
    const used = new Set([...base.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]!));
    expect([...used].filter((n) => !tokens.has(n) && !layout.has(n))).toEqual([]);
  });
});

describe('neutralidad del paquete', () => {
  // Nada propio de una app concreta: ni nombres, ni datos, ni textos.
  const FORBIDDEN = /kraya|hogar|household|market|quality|expiry|camera|\bhh-/i;

  it.each([
    ['tokens.css', tokensCss],
    ['base.css', base],
  ])('%s no contiene nada propio de una app', (_, css) => {
    expect(css.match(FORBIDDEN)).toBeNull();
  });
});

describe('detector de literales', () => {
  it('encuentra colores, longitudes y números sueltos', () => {
    expect(literals('1px solid #fff')).toEqual(['#fff', '1px']);
    expect(literals('0 6px 20px rgb(0 0 0 / 15%)')).toEqual(['rgb(0 0 0 / 15%)', '6px', '20px']);
    expect(literals('600')).toEqual(['600']);
  });
  it('admite fichas, 0, porcentajes y el -1 de un calc', () => {
    expect(literals('var(--sp-2) 0')).toEqual([]);
    expect(literals('calc(-1 * var(--sp-4))')).toEqual([]);
    expect(literals('var(--color-bg) center / 75% 75% no-repeat')).toEqual([]);
  });
});
