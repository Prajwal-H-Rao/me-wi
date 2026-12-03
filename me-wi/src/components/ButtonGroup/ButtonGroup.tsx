import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Orientation. */
  orientation?: 'horizontal' | 'vertical';
}

/** Group buttons. */
export function ButtonGroup({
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
  orientation = 'horizontal',
  children,
  ...rest
}: ButtonGroupProps) {
  void size;
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        role="group"
        data-theme={theme}
        className={cn('join', className, orientation === 'vertical' && 'join-vertical')}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
        {...rest}
      >
        {children}
      </div>
    </MaybeShadow>
  );
}
