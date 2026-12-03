import type { AnchorHTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color' | 'size' | 'style' | 'className'>,
    BaseProps {
  children?: ReactNode;
  /** Hover behavior. */
  hover?: boolean;
}

/** Link. No gradient. */
export function Link({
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
  hover = true,
  children,
  ...rest
}: LinkProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'link', colorVar: '--me-wi-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <a id={id} data-theme={theme} className={cn('link', hover && 'link-hover', resolved.className)} style={resolved.style} {...rest}>
        {children}
      </a>
    </MaybeShadow>
  );
}
