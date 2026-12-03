import type { LabelHTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { tokenToVar } from '../../lib/cssColor';

export interface LabelProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
}

/** Label. */
export function Label({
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
}: LabelProps) {

  return (
    <>
      <label id={id} data-theme={theme} className={cn('label', className)} style={{ color: foreground ?? tokenToVar(color), ...style }} {...rest}>
        {children}
      </label>
    </>
  );
}
