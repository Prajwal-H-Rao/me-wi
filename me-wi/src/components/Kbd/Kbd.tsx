import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';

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
  variant,
  className,
  style,
  id,
  children,
  ...rest
}: KbdProps) {
  void variant;
  return (
    <>
      <kbd id={id} data-theme={theme} className={cn('kbd', className, sizeClass('kbd', size))} style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties} {...rest}>
        {children}
      </kbd>
    </>
  );
}
