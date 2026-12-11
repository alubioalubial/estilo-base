import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from './cx.js';
/** Acciones de un formulario: «Cancelar» y el principal (el último) a la derecha; las secundarias, a la izquierda. */
export function FormActions({ submitLabel, cancelLabel, onCancel, onSubmit, form, disabled, start, variant = 'bar' }) {
    return (_jsxs("div", { className: cx('sheet__actions', variant === 'inline' && 'form-actions--inline'), children: [start, _jsxs("span", { className: "sheet__actions-end", children: [_jsx("button", { type: "button", className: "btn", onClick: onCancel, children: cancelLabel }), _jsx("button", { type: onSubmit ? 'button' : 'submit', form: onSubmit ? undefined : form, className: "btn", disabled: disabled, onClick: onSubmit, children: submitLabel })] })] }));
}
