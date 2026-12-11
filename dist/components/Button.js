import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from './cx.js';
/** Botón con el marcado de `.btn`. `type="button"` por defecto (nunca envía un formulario sin querer). */
export function Button({ variant = 'default', label, className, type = 'button', children, ...rest }) {
    return (_jsx("button", { type: type, className: cx('btn', variant !== 'default' && `btn--${variant}`, className), "aria-label": variant === 'icon' ? label : rest['aria-label'], title: variant === 'icon' ? (rest.title ?? label) : rest.title, ...rest, children: children }));
}
/** Botón con aspecto de enlace (`.link-button`): una acción discreta dentro de un texto o una fila. */
export function LinkButton({ className, type = 'button', children, ...rest }) {
    return (_jsx("button", { type: type, className: cx('link-button', className), ...rest, children: children }));
}
