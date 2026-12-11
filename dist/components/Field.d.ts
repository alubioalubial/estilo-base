import { type ReactElement, type ReactNode } from 'react';
type ControlProps = {
    id?: string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean | 'true' | 'false';
};
export interface FieldProps {
    label: ReactNode;
    /** El control (`input`, `select` o `textarea`): recibe el `id`, la descripción y `aria-invalid`. */
    children: ReactElement<ControlProps>;
    help?: ReactNode;
    error?: ReactNode;
    className?: string;
}
/** Campo con su etiqueta, su ayuda y su error enlazados al control (`.field`). */
export declare function Field({ label, children, help, error, className }: FieldProps): import("react").JSX.Element;
export {};
