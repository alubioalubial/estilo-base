/**
 * Contraste de colores según WCAG 2.1 (https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio).
 * Acepta `#rgb`, `#rrggbb`, `rgb(r, g, b)`, `rgb(r g b)` y `rgb(r g b / a)`; un color con
 * transparencia se mezcla sobre el fondo (que debe ser opaco).
 */
/** Relación de contraste (1–21) del color `foreground` sobre `background`. */
export declare function contrastRatio(foreground: string, background: string): number;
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
export declare function assertContrast(pairs: ContrastPair[]): ContrastFailure[];
