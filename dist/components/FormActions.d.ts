import type { ReactNode } from 'react';
export interface FormActionsProps {
    /** Texto del botón principal («Crear», «Guardar»…). */
    submitLabel: ReactNode;
    /** Texto de «Cancelar» (el paquete no lleva textos). */
    cancelLabel: ReactNode;
    onCancel: () => void;
    /** Sin él, el principal envía el formulario que lo contiene (o el de `form`). */
    onSubmit?: () => void;
    form?: string;
    disabled?: boolean;
    /** Acciones secundarias a la izquierda (p. ej. «Eliminar»). */
    start?: ReactNode;
    /** `bar` (por defecto): barra fija al pie. `inline`: la misma disposición dentro de una tarjeta. */
    variant?: 'bar' | 'inline';
}
/** Acciones de un formulario: «Cancelar» y el principal (el último) a la derecha; las secundarias, a la izquierda. */
export declare function FormActions({ submitLabel, cancelLabel, onCancel, onSubmit, form, disabled, start, variant }: FormActionsProps): import("react").JSX.Element;
