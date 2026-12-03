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
  children,
  ...rest
}: ToastProps) {
  void size;
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('toast', className, `toast-${vertical}`, `toast-${horizontal}`)}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
        {...rest}
      >
        {children}
      </div>
    </MaybeShadow>
  );
}
