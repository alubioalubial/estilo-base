import { useEffect, useId, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { cx } from './cx.js';
import { useSheetFocus } from './useSheetFocus.js';

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** `bottom` (por defecto): ficha que sube desde abajo. `page`: a pantalla completa. */
  variant?: 'bottom' | 'page';
  children: ReactNode;
  className?: string;
}

const FOCUSABLE = 'input, select, textarea, button, [href], [tabindex]:not([tabindex="-1"])';

/**
 * Ficha o diálogo modal: foco en el primer control al abrir, Escape cierra, tocar el velo cierra y,
 * al cerrar, el foco vuelve a lo que la abrió.
 */
export function Sheet({ open, onClose, title, variant = 'bottom', children, className }: SheetProps) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLElement | null>(null);
  const opener = useRef<Element | null>(null);

  if (open && !opener.current && typeof document !== 'undefined') opener.current = document.activeElement;

  useEffect(() => {
    if (!open) return;
    return () => {
      const back = opener.current;
      opener.current = null;
      if (back instanceof HTMLElement) back.focus();
    };
  }, [open]);

  return open ? <SheetBody {...{ panel, first, titleId, onClose, title, variant, className }}>{children}</SheetBody> : null;
}

function SheetBody({
  panel,
  first,
  titleId,
  onClose,
  title,
  variant,
  className,
  children,
}: Omit<SheetProps, 'open'> & {
  panel: RefObject<HTMLDivElement | null>;
  first: RefObject<HTMLElement | null>;
  titleId: string;
}) {
  // Antes de los efectos (el de `useSheetFocus` enfoca `first`).
  useLayoutEffect(() => {
    first.current = panel.current?.querySelector<HTMLElement>(FOCUSABLE) ?? panel.current;
  }, [first, panel]);
  useSheetFocus(first, onClose);
  return (
    <div className={cx('sheet-backdrop', variant === 'page' && 'sheet-backdrop--page')} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panel}
        className={cx('sheet', variant === 'page' && 'sheet--page', className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
