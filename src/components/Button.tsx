import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx.js';

type Common = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

export type ButtonProps = Common &
  (
    | { variant?: 'default' | 'danger' | 'compact' | 'on-primary'; children: ReactNode; label?: string }
    | {
        variant: 'icon';
        /** Nombre accesible: obligatorio, porque el botón solo muestra un icono. */
        label: string;
        children: ReactNode;
      }
  );

/** Botón con el marcado de `.btn`. `type="button"` por defecto (nunca envía un formulario sin querer). */
export function Button({ variant = 'default', label, className, type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('btn', variant !== 'default' && `btn--${variant}`, className)}
      aria-label={variant === 'icon' ? label : rest['aria-label']}
      title={variant === 'icon' ? (rest.title ?? label) : rest.title}
      {...rest}
    >
      {children}
    </button>
  );
}

export type LinkButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { children: ReactNode };

/** Botón con aspecto de enlace (`.link-button`): una acción discreta dentro de un texto o una fila. */
export function LinkButton({ className, type = 'button', children, ...rest }: LinkButtonProps) {
  return (
    <button type={type} className={cx('link-button', className)} {...rest}>
      {children}
    </button>
  );
}
