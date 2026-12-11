import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef } from 'react';
import { cx } from './cx.js';
import { useSheetFocus } from './useSheetFocus.js';
const FOCUSABLE = 'input, select, textarea, button, [href], [tabindex]:not([tabindex="-1"])';
/**
 * Ficha o diálogo modal: foco en el primer control al abrir, Escape cierra, tocar el velo cierra y,
 * al cerrar, el foco vuelve a lo que la abrió.
 */
export function Sheet({ open, onClose, title, variant = 'bottom', children, className }) {
    const titleId = useId();
    const panel = useRef(null);
    const first = useRef(null);
    const opener = useRef(null);
    if (open && !opener.current && typeof document !== 'undefined')
        opener.current = document.activeElement;
    useEffect(() => {
        if (!open)
            return;
        return () => {
            const back = opener.current;
            opener.current = null;
            if (back instanceof HTMLElement)
                back.focus();
        };
    }, [open]);
    return open ? _jsx(SheetBody, { panel, first, titleId, onClose, title, variant, className, children: children }) : null;
}
function SheetBody({ panel, first, titleId, onClose, title, variant, className, children, }) {
    // Antes de los efectos (el de `useSheetFocus` enfoca `first`).
    useLayoutEffect(() => {
        first.current = panel.current?.querySelector(FOCUSABLE) ?? panel.current;
    }, [first, panel]);
    useSheetFocus(first, onClose);
    return (_jsx("div", { className: cx('sheet-backdrop', variant === 'page' && 'sheet-backdrop--page'), onClick: (e) => e.target === e.currentTarget && onClose(), children: _jsxs("div", { ref: panel, className: cx('sheet', variant === 'page' && 'sheet--page', className), role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, tabIndex: -1, children: [_jsx("h2", { id: titleId, children: title }), children] }) }));
}
