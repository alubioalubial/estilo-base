import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx.js';

/** Chip que se activa y desactiva (`aria-pressed`). */
export function Chip({
  pressed,
  className,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return <button type={type} className={cx('chip', className)} aria-pressed={pressed} {...rest} />;
}

export interface ChoiceItem<T extends string> {
  value: T;
  label: ReactNode;
}

interface ChoiceProps<T extends string> {
  items: ReadonlyArray<ChoiceItem<T>>;
  value: T;
  onChange: (value: T) => void;
  /** Nombre accesible del grupo. */
  label: string;
  className?: string;
}

/** Pestañas (`tablist`/`tab`): cambian lo que se ve debajo. */
export function Tabs<T extends string>({ items, value, onChange, label, className }: ChoiceProps<T>) {
  return (
    <div className={cx('tabs', className)} role="tablist" aria-label={label}>
      {items.map((it) => (
        <button
          key={it.value}
          type="button"
          role="tab"
          className="tabs__tab"
          aria-selected={it.value === value}
          tabIndex={it.value === value ? 0 : -1}
          onClick={() => onChange(it.value)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

/** Control segmentado: una opción de unas pocas, con botones de `aria-pressed`. */
export function Segmented<T extends string>({ items, value, onChange, label, className }: ChoiceProps<T>) {
  return (
    <div className={cx('segmented', className)} role="group" aria-label={label}>
      {items.map((it) => (
        <button key={it.value} type="button" aria-pressed={it.value === value} onClick={() => onChange(it.value)}>
          {it.label}
        </button>
      ))}
    </div>
  );
}
