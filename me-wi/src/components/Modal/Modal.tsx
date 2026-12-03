import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { Button } from '../Button';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { tokenToVar } from '../../lib/cssColor';

export interface ModalProps extends BaseProps {
  /** Open state. */
  open?: boolean;
  /** Called when backdrop or close button is used. */
  onClose?: () => void;
  /** Title. */
  title?: ReactNode;
  /** Actions in `modal-action`. */
  actions?: ReactNode;
  /** Hide backdrop. */
  hideBackdrop?: boolean;
  /** Show close button. */
  showClose?: boolean;
  children?: ReactNode;
}

/** Modal. Controlled. No blur. */
export function Modal({
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  variant,
  className,
  style,
  id,
  open = false,
  onClose,
  title,
  actions,
  hideBackdrop,
  showClose = true,
  children,
}: ModalProps) {
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('modal', className, open && 'modal-open')}
        style={{ color: foreground, '--me-wi-size': sizeToLength(size), ...style } as CSSProperties}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="modal-box" style={{ background: background ?? tokenToVar(color), borderColor }}>
          {showClose ? (
            <Button
              size="s"
              variant="ghost"
              className="modal-close"
              aria-label="Close"
              onClick={onClose}
            >
              x
            </Button>
          ) : null}
          {title ? <h3 className="modal-title">{title}</h3> : null}
          {children}
          {actions ? <div className="modal-action">{actions}</div> : null}
        </div>
        {hideBackdrop ? null : (
          <button type="button" className="modal-backdrop" aria-label="Close" onClick={onClose}>
            <span aria-hidden="true" />
          </button>
        )}
      </div>
    </MaybeShadow>
  );
}

function sizeToLength(size: BaseProps['size']): string | undefined {
  if (size == null) return undefined;
  if (typeof size === 'number') return `${size}px`;
  const map: Record<string, string> = { s: '16rem', m: '24rem', l: '32rem' };
  return map[size] ?? size;
}
