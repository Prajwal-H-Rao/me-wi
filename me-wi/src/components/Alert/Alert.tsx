import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** ARIA role. */
  role?: string;
}

/** Alert. Colors, sizes, themes, shadow DOM. */
export function Alert({
  size,
  color = 'info',
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  variant,
  className,
  style,
  id,
  role = 'alert',
  children,
  ...rest
}: AlertProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'alert', colorVar: '--me-wi-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} role={role} data-theme={theme} className={cn('alert', resolved.className)} style={resolved.style} {...rest}>
        {children}
      </div>
    </MaybeShadow>
  );
}
