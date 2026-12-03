import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Vertical position. */
  vertical?: 'top' | 'middle' | 'bottom';
  /** Horizontal position. */
  horizontal?: 'start' | 'center' | 'end';
  /** Open state. When false, renders nothing. */
  open?: boolean;
  /** Called when close is requested. */
  onClose?: () => void;
}

/** Toast container. Put `Alert` inside. */
export function Toast({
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
  vertical = 'bottom',
  horizontal = 'end',
  open = true,
  onClose,
  children,
  ...rest
}: ToastProps) {
  if (!open) return null;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('toast', className, `toast-${vertical}`, `toast-${horizontal}`)}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, zIndex: 9999, ...style } as CSSProperties}
        {...rest}
      >
        {onClose ? (
          <button type="button" aria-label="Close" className="me-wi-toast-close" onClick={onClose} style={{ position: 'absolute', top: '0.25rem', right: '0.25rem', background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1 }}>x</button>
        ) : null}
        {children}
      </div>
    </MaybeShadow>
  );
}
