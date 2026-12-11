import type { ReactNode } from 'react';
export type NoticeTone = 'warning' | 'danger' | 'info';
type CloseProps = {
    onClose?: undefined;
    closeLabel?: undefined;
} | {
    onClose: () => void;
    closeLabel: ReactNode;
};
export type NoticeProps = {
    tone?: NoticeTone;
    children: ReactNode;
    /** Botones de acción del aviso. */
    action?: ReactNode;
    className?: string;
} & CloseProps;
/** Aviso en franja. Un aviso de peligro se anuncia como alerta; los demás, como estado. */
export declare function Notice({ tone, children, action, onClose, closeLabel, className }: NoticeProps): import("react").JSX.Element;
/** Aviso flotante (p. ej. con «Deshacer»). */
export declare function Toast({ children, action, className }: {
    children: ReactNode;
    action?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export {};
