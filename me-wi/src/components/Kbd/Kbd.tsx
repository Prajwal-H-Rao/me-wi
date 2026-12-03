import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface KbdProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
}

/** Keyboard key. */
export function Kbd({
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
  children,
  ...rest
}: KbdProps) {
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <kbd id={id} data-theme={theme} className={cn('kbd', className, sizeClass('kbd', size))} style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties} {...rest}>
        {children}
      </kbd>
    </MaybeShadow>
  );
}
