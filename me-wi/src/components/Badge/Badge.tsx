import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface BadgeProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>,
    BaseProps {
  children?: ReactNode;
}

/** Badge. Sizes `s/m/l`, custom sizes, colors, themes, shadow DOM. */
export function Badge({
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
}: BadgeProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'badge', colorVar: '--badge-color', contentVar: '--badge-fg' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <span id={id} data-theme={theme} className={cn('badge', resolved.className)} style={resolved.style} {...rest}>
        {children}
      </span>
    </MaybeShadow>
  );
}
