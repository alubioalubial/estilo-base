import { type ReactNode } from 'react';
export interface SheetProps {
    open: boolean;
    onClose: () => void;
    title: ReactNode;
    /** `bottom` (por defecto): ficha que sube desde abajo. `page`: a pantalla completa. */
    variant?: 'bottom' | 'page';
    children: ReactNode;
    className?: string;
}
/**
 * Ficha o diálogo modal: foco en el primer control al abrir, Escape cierra, tocar el velo cierra y,
 * al cerrar, el foco vuelve a lo que la abrió.
 */
export declare function Sheet({ open, onClose, title, variant, children, className }: SheetProps): import("react").JSX.Element | null;
