import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react';
import { cx } from './cx.js';

type ControlProps = { id?: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean | 'true' | 'false' };

export interface FieldProps {
  label: ReactNode;
  /** El control (`input`, `select` o `textarea`): recibe el `id`, la descripción y `aria-invalid`. */
  children: ReactElement<ControlProps>;
  help?: ReactNode;
  error?: ReactNode;
  className?: string;
}

/** Campo con su etiqueta, su ayuda y su error enlazados al control (`.field`). */
export function Field({ label, children, help, error, className }: FieldProps) {
  const auto = useId();
  const id = (isValidElement(children) && children.props.id) || auto;
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = cx(children.props['aria-describedby'], helpId, errorId) || undefined;
  return (
    <div className={cx('field', className)}>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, { id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : children.props['aria-invalid'] })}
      {help && (
        <p id={helpId} className="field__help">
          {help}
        </p>
      )}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}
