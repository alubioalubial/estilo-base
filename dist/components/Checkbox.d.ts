import type { InputHTMLAttributes, ReactNode } from 'react';
export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> & {
    label: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
};
/** Casilla con su etiqueta; toda la fila es el objetivo táctil (`.check-row`). */
export declare function Checkbox({ label, checked, onChange, className, ...rest }: CheckboxProps): import("react").JSX.Element;
/** Interruptor: el aspecto de la casilla con el papel de `switch` (activa o desactiva al momento). */
export declare function Switch({ label, checked, onChange, className, ...rest }: CheckboxProps): import("react").JSX.Element;
