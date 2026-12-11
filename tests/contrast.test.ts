import { describe, expect, it } from 'vitest';
import { assertContrast, contrastRatio } from '../src/contrast';

describe('contrastRatio', () => {
  it('negro sobre blanco es 21:1', () => {
    expect(contrastRatio('#000', '#ffffff')).toBeCloseTo(21, 5);
  });
  it('mismo color es 1:1', () => {
    expect(contrastRatio('#2f6f4f', '#2f6f4f')).toBeCloseTo(1, 5);
  });
  it('valores de referencia', () => {
    expect(contrastRatio('#2f6f4f', '#fff')).toBeCloseTo(5.99, 2);
    expect(contrastRatio('#767676', '#fff')).toBeCloseTo(4.54, 2);
  });
  it('es simétrica', () => {
    expect(contrastRatio('#fff', '#767676')).toBeCloseTo(contrastRatio('#767676', '#fff'), 10);
  });
  it('acepta rgb() con comas, con espacios y con transparencia sobre fondo opaco', () => {
    expect(contrastRatio('rgb(0, 0, 0)', '#fff')).toBeCloseTo(21, 5);
    expect(contrastRatio('rgb(0 0 0)', '#fff')).toBeCloseTo(21, 5);
    // Negro al 0 % sobre blanco es blanco.
    expect(contrastRatio('rgb(0 0 0 / 0)', '#fff')).toBeCloseTo(1, 5);
    // Negro al 50 % sobre blanco es #808080 (≈ 3,95:1).
    expect(contrastRatio('rgb(0 0 0 / 0.5)', '#fff')).toBeCloseTo(contrastRatio('#808080', '#fff'), 1);
  });
  it('rechaza colores no admitidos y fondos transparentes', () => {
    expect(() => contrastRatio('red', '#fff')).toThrow();
    expect(() => contrastRatio('#000', 'rgb(0 0 0 / 0.5)')).toThrow();
  });
});

describe('assertContrast', () => {
  it('devuelve solo las parejas que no llegan', () => {
    const fails = assertContrast([
      { fg: '#000', bg: '#fff', min: 4.5, label: 'texto' },
      { fg: '#999', bg: '#fff', min: 4.5, label: 'atenuado' },
    ]);
    expect(fails.map((f) => f.label)).toEqual(['atenuado']);
    expect(fails[0]!.ratio).toBeLessThan(4.5);
  });
});
