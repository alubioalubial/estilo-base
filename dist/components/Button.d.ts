import type { ButtonHTMLAttributes, ReactNode } from 'react';
type Common = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;
export type ButtonProps = Common & ({
    variant?: 'default' | 'danger' | 'compact' | 'on-primary';
    children: ReactNode;
    label?: string;
} | {
    variant: 'icon';
    /** Nombre accesible: obligatorio, porque el botón solo muestra un icono. */
    label: string;
    children: ReactNode;
});
/** Botón con el marcado de `.btn`. `type="button"` por defecto (nunca envía un formulario sin querer). */
export declare function Button({ variant, label, className, type, children, ...rest }: ButtonProps): import("react").JSX.Element;
export type LinkButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    children: ReactNode;
};
/** Botón con aspecto de enlace (`.link-button`): una acción discreta dentro de un texto o una fila. */
export declare function LinkButton({ className, type, children, ...rest }: LinkButtonProps): import("react").JSX.Element;
export {};
