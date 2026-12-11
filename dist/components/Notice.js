import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from './cx.js';
/** Aviso en franja. Un aviso de peligro se anuncia como alerta; los demás, como estado. */
export function Notice({ tone = 'warning', children, action, onClose, closeLabel, className }) {
    return (_jsxs("div", { className: cx('notice', tone !== 'warning' && `notice--${tone}`, className), role: tone === 'danger' ? 'alert' : 'status', children: [_jsx("div", { children: children }), (action || onClose) && (_jsxs("div", { className: "notice__actions", children: [action, onClose && (_jsx("button", { type: "button", className: "btn", onClick: onClose, children: closeLabel }))] }))] }));
}
/** Aviso flotante (p. ej. con «Deshacer»). */
export function Toast({ children, action, className }) {
    return (_jsxs("div", { className: cx('toast', className), role: "status", children: [_jsx("span", { children: children }), action] }));
}
