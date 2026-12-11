import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx.js';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> & {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** Casilla con su etiqueta; toda la fila es el objetivo táctil (`.check-row`). */
export function Checkbox({ label, checked, onChange, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx('check-row', className)}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} {...rest} />
      <span>{label}</span>
    </label>
  );
}

/** Interruptor: el aspecto de la casilla con el papel de `switch` (activa o desactiva al momento). */
export function Switch({ label, checked, onChange, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx('check-row switch', className)}>
      <input type="checkbox" role="switch" aria-checked={checked} checked={checked} onChange={(e) => onChange(e.target.checked)} {...rest} />
      <span>{label}</span>
    </label>
  );
}
