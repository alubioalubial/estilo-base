import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cloneElement, isValidElement, useId } from 'react';
import { cx } from './cx.js';
/** Campo con su etiqueta, su ayuda y su error enlazados al control (`.field`). */
export function Field({ label, children, help, error, className }) {
    const auto = useId();
    const id = (isValidElement(children) && children.props.id) || auto;
    const helpId = help ? `${id}-help` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = cx(children.props['aria-describedby'], helpId, errorId) || undefined;
    return (_jsxs("div", { className: cx('field', className), children: [_jsx("label", { htmlFor: id, children: label }), cloneElement(children, { id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : children.props['aria-invalid'] }), help && (_jsx("p", { id: helpId, className: "field__help", children: help })), error && (_jsx("p", { id: errorId, className: "field__error", children: error }))] }));
}
