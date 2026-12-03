import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface ListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
}

/** List. */
export function List({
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
}: ListProps) {
  void size;
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <ul id={id} data-theme={theme} className={cn('list', className)} style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties} {...rest}>
        {children}
      </ul>
    </MaybeShadow>
  );
}
