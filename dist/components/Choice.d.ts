import type { ButtonHTMLAttributes, ReactNode } from 'react';
/** Chip que se activa y desactiva (`aria-pressed`). */
export declare function Chip({ pressed, className, type, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & {
    pressed?: boolean;
}): import("react").JSX.Element;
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
export declare function Tabs<T extends string>({ items, value, onChange, label, className }: ChoiceProps<T>): import("react").JSX.Element;
/** Control segmentado: una opción de unas pocas, con botones de `aria-pressed`. */
export declare function Segmented<T extends string>({ items, value, onChange, label, className }: ChoiceProps<T>): import("react").JSX.Element;
export {};
