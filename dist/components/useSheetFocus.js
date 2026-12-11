import { useEffect, useRef } from 'react';
/**
 * Al abrir una ficha: foco en su primer campo **una sola vez** y Escape para cerrarla.
 *
 * `onClose` suele ser una función nueva en cada render del padre. Si el foco dependiera de ella,
 * cada render lo devolvería al primer campo y lo que se estuviera escribiendo en otro acabaría en
 * él. Por eso Escape usa siempre el `onClose` más reciente sin volver a enfocar.
 */
export function useSheetFocus(first, onClose) {
    const close = useRef(onClose);
    useEffect(() => {
        close.current = onClose;
    }, [onClose]);
    useEffect(() => {
        first.current?.focus();
        const onKey = (e) => e.key === 'Escape' && close.current();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [first]);
}
