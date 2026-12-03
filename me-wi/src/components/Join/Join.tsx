import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface JoinProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  orientation?: 'horizontal' | 'vertical';
}

/** Join. Group inputs and buttons. */
export function Join({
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
}: JoinProps) {
  void size;
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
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
