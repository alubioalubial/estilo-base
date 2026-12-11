import type { ReactNode } from 'react';
import { cx } from './cx.js';

export type NoticeTone = 'warning' | 'danger' | 'info';

type CloseProps = { onClose?: undefined; closeLabel?: undefined } | { onClose: () => void; closeLabel: ReactNode };

export type NoticeProps = {
  tone?: NoticeTone;
  children: ReactNode;
  /** Botones de acción del aviso. */
  action?: ReactNode;
  className?: string;
} & CloseProps;

/** Aviso en franja. Un aviso de peligro se anuncia como alerta; los demás, como estado. */
export function Notice({ tone = 'warning', children, action, onClose, closeLabel, className }: NoticeProps) {
  return (
    <div className={cx('notice', tone !== 'warning' && `notice--${tone}`, className)} role={tone === 'danger' ? 'alert' : 'status'}>
      <div>{children}</div>
      {(action || onClose) && (
        <div className="notice__actions">
          {action}
          {onClose && (
            <button type="button" className="btn" onClick={onClose}>
              {closeLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/** Aviso flotante (p. ej. con «Deshacer»). */
export function Toast({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('toast', className)} role="status">
      <span>{children}</span>
      {action}
    </div>
  );
}
