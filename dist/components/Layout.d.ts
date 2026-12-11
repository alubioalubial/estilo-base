import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';
/** Sección con título y nombre accesible (`.card` con `h2`). */
export declare function Section({ id, title, children, className }: {
    id: string;
    title: ReactNode;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Lista con las filas comunes (`.list`). */
export declare function List({ className, ...rest }: HTMLAttributes<HTMLUListElement>): import("react").JSX.Element;
/** Fila de una lista; `highlight` la destaca con el fondo de superficie. */
export declare function ListItem({ highlight, className, ...rest }: LiHTMLAttributes<HTMLLIElement> & {
    highlight?: boolean;
}): import("react").JSX.Element;
export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'brand';
/** Etiqueta pequeña en píldora. */
export declare function Badge({ tone, className, ...rest }: HTMLAttributes<HTMLSpanElement> & {
    tone?: BadgeTone;
}): import("react").JSX.Element;
/** Barra de búsqueda y filtros de una lista; con `label`, es una región de búsqueda con nombre. */
export declare function FilterBar({ label, className, children }: {
    label?: string;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** Cabecera de la página: el título (`h1`) y, a la derecha, sus acciones. */
export declare function PageHead({ title, actions, children, className }: {
    title: ReactNode;
    actions?: ReactNode;
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Estado vacío de una lista o una pantalla. */
export declare function EmptyState({ title, children, action }: {
    title: ReactNode;
    children?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
/** Texto solo para lectores de pantalla. */
export declare function VisuallyHidden({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
