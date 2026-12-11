import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from './cx.js';
/** Sección con título y nombre accesible (`.card` con `h2`). */
export function Section({ id, title, children, className }) {
    return (_jsxs("section", { className: cx('card', className), "aria-labelledby": id, children: [_jsx("h2", { id: id, children: title }), children] }));
}
/** Lista con las filas comunes (`.list`). */
export function List({ className, ...rest }) {
    return _jsx("ul", { className: cx('list', className), ...rest });
}
/** Fila de una lista; `highlight` la destaca con el fondo de superficie. */
export function ListItem({ highlight, className, ...rest }) {
    return _jsx("li", { className: cx(highlight && 'item--highlight', className), ...rest });
}
/** Etiqueta pequeña en píldora. */
export function Badge({ tone = 'neutral', className, ...rest }) {
    return _jsx("span", { className: cx('badge', tone !== 'neutral' && `badge--${tone}`, className), ...rest });
}
/** Barra de búsqueda y filtros de una lista; con `label`, es una región de búsqueda con nombre. */
export function FilterBar({ label, className, children }) {
    return (_jsx("div", { className: cx('filter-bar', className), role: label ? 'search' : undefined, "aria-label": label, children: children }));
}
/** Cabecera de la página: el título (`h1`) y, a la derecha, sus acciones. */
export function PageHead({ title, actions, children, className }) {
    return (_jsxs("div", { className: cx('page-head', className), children: [_jsxs("div", { className: "row-between", children: [_jsx("h1", { className: "page-title", children: title }), actions && _jsx("div", { className: "row", children: actions })] }), children] }));
}
/** Estado vacío de una lista o una pantalla. */
export function EmptyState({ title, children, action }) {
    return (_jsxs("div", { className: "empty", children: [_jsx("p", { className: "empty__title", children: title }), children && _jsx("p", { children: children }), action] }));
}
/** Texto solo para lectores de pantalla. */
export function VisuallyHidden({ children }) {
    return _jsx("span", { className: "visually-hidden", children: children });
}
