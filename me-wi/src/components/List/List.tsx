import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';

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
  variant,
  className,
  style,
  id,
  children,
  ...rest
}: ListProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant, className, style }, { classPrefix: 'list', colorVar: '--me-wi-color' });
  // className consumed by resolveStyles
  return (
    <>
      <ul id={id} data-theme={theme} className={cn('list', resolved.className, className)} style={resolved.style} {...rest}>
        {children}
      </ul>
    </>
  );
}
