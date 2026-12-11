import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from './cx.js';
/** Casilla con su etiqueta; toda la fila es el objetivo táctil (`.check-row`). */
export function Checkbox({ label, checked, onChange, className, ...rest }) {
    return (_jsxs("label", { className: cx('check-row', className), children: [_jsx("input", { type: "checkbox", checked: checked, onChange: (e) => onChange(e.target.checked), ...rest }), _jsx("span", { children: label })] }));
}
/** Interruptor: el aspecto de la casilla con el papel de `switch` (activa o desactiva al momento). */
export function Switch({ label, checked, onChange, className, ...rest }) {
    return (_jsxs("label", { className: cx('check-row switch', className), children: [_jsx("input", { type: "checkbox", role: "switch", "aria-checked": checked, checked: checked, onChange: (e) => onChange(e.target.checked), ...rest }), _jsx("span", { children: label })] }));
}
