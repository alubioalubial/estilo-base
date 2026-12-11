import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx.js';

/** Sección con título y nombre accesible (`.card` con `h2`). */
export function Section({ id, title, children, className }: { id: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx('card', className)} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

/** Lista con las filas comunes (`.list`). */
export function List({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('list', className)} {...rest} />;
}

/** Fila de una lista; `highlight` la destaca con el fondo de superficie. */
export function ListItem({ highlight, className, ...rest }: LiHTMLAttributes<HTMLLIElement> & { highlight?: boolean }) {
  return <li className={cx(highlight && 'item--highlight', className)} {...rest} />;
}

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'brand';

/** Etiqueta pequeña en píldora. */
export function Badge({ tone = 'neutral', className, ...rest }: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return <span className={cx('badge', tone !== 'neutral' && `badge--${tone}`, className)} {...rest} />;
}

/** Barra de búsqueda y filtros de una lista; con `label`, es una región de búsqueda con nombre. */
export function FilterBar({ label, className, children }: { label?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cx('filter-bar', className)} role={label ? 'search' : undefined} aria-label={label}>
      {children}
    </div>
  );
}

/** Cabecera de la página: el título (`h1`) y, a la derecha, sus acciones. */
export function PageHead({ title, actions, children, className }: { title: ReactNode; actions?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={cx('page-head', className)}>
      <div className="row-between">
        <h1 className="page-title">{title}</h1>
        {actions && <div className="row">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

/** Estado vacío de una lista o una pantalla. */
export function EmptyState({ title, children, action }: { title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty">
      <p className="empty__title">{title}</p>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}

/** Texto solo para lectores de pantalla. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="visually-hidden">{children}</span>;
}
