import type { LabelHTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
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
  shadow,
  variant,
  className,
  style,
  id,
  children,
  ...rest
}: LabelProps) {
  void size;
  void variant;
  void background;
  void borderColor;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <label id={id} data-theme={theme} className={cn('label', className)} style={{ color: foreground ?? tokenToVar(color), ...style }} {...rest}>
        {children}
      </label>
    </MaybeShadow>
  );
}
