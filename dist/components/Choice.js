import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from './cx.js';
/** Chip que se activa y desactiva (`aria-pressed`). */
export function Chip({ pressed, className, type = 'button', ...rest }) {
    return _jsx("button", { type: type, className: cx('chip', className), "aria-pressed": pressed, ...rest });
}
/** Pestañas (`tablist`/`tab`): cambian lo que se ve debajo. */
export function Tabs({ items, value, onChange, label, className }) {
    return (_jsx("div", { className: cx('tabs', className), role: "tablist", "aria-label": label, children: items.map((it) => (_jsx("button", { type: "button", role: "tab", className: "tabs__tab", "aria-selected": it.value === value, tabIndex: it.value === value ? 0 : -1, onClick: () => onChange(it.value), children: it.label }, it.value))) }));
}
/** Control segmentado: una opción de unas pocas, con botones de `aria-pressed`. */
export function Segmented({ items, value, onChange, label, className }) {
    return (_jsx("div", { className: cx('segmented', className), role: "group", "aria-label": label, children: items.map((it) => (_jsx("button", { type: "button", "aria-pressed": it.value === value, onClick: () => onChange(it.value), children: it.label }, it.value))) }));
}
