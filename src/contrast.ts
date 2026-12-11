/**
 * Contraste de colores según WCAG 2.1 (https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio).
 * Acepta `#rgb`, `#rrggbb`, `rgb(r, g, b)`, `rgb(r g b)` y `rgb(r g b / a)`; un color con
 * transparencia se mezcla sobre el fondo (que debe ser opaco).
 */

type Rgba = [number, number, number, number];

function parse(color: string): Rgba {
  const c = color.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(c);
  if (hex) {
    const h = hex[1]!.length === 3 ? [...hex[1]!].map((x) => x + x).join('') : hex[1]!;
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1) as Rgba;
  }
  const rgb = /^rgba?\(([^)]+)\)$/.exec(c);
  if (rgb) {
    const parts = rgb[1]!.split(/[\s,/]+/).filter(Boolean);
    if (parts.length === 3 || parts.length === 4) {
      const n = parts.map((p, i) => (p.endsWith('%') ? (parseFloat(p) / 100) * (i < 3 ? 255 : 1) : parseFloat(p)));
      if (n.every((x) => Number.isFinite(x))) return [n[0]!, n[1]!, n[2]!, n[3] ?? 1];
    }
  }
  throw new Error(`Color no admitido: ${color}`);
}

function luminance([r, g, b]: Rgba): number {
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Relación de contraste (1–21) del color `foreground` sobre `background`. */
export function contrastRatio(foreground: string, background: string): number {
  const bg = parse(background);
  if (bg[3] < 1) throw new Error(`El fondo debe ser opaco: ${background}`);
  const fg = parse(foreground);
  const a = fg[3];
  const mixed: Rgba = [0, 1, 2].map((i) => fg[i]! * a + bg[i]! * (1 - a)).concat(1) as Rgba;
  const [hi, lo] = [luminance(mixed), luminance(bg)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

export interface ContrastPair {
  fg: string;
  bg: string;
  /** Mínimo exigido: 4,5 para texto normal y 3 para bordes de control, foco y texto grande. */
  min: number;
  label: string;
}

export interface ContrastFailure extends ContrastPair {
  ratio: number;
}

/** Las parejas que no llegan a su mínimo (vacío si todas cumplen). */
export function assertContrast(pairs: ContrastPair[]): ContrastFailure[] {
  return pairs
    .map((p) => ({ ...p, ratio: contrastRatio(p.fg, p.bg) }))
    .filter((p) => p.ratio < p.min);
}
