import { type RefObject } from 'react';
/**
 * Al abrir una ficha: foco en su primer campo **una sola vez** y Escape para cerrarla.
 *
 * `onClose` suele ser una función nueva en cada render del padre. Si el foco dependiera de ella,
 * cada render lo devolvería al primer campo y lo que se estuviera escribiendo en otro acabaría en
 * él. Por eso Escape usa siempre el `onClose` más reciente sin volver a enfocar.
 */
export declare function useSheetFocus(first: RefObject<HTMLElement | null>, onClose: () => void): void;
