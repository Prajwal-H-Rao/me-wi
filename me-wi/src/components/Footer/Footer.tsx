import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface FooterProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Center content. */
  center?: boolean;
}

/** Footer. */
export function Footer({
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
  center,
  children,
  ...rest
}: FooterProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'footer', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <footer
        id={id}
        data-theme={theme}
        className={cn('footer', 'me-wi-footer', resolved.className, className, center && 'footer-center')}
        style={resolved.style}
        {...rest}
      >
        {children}
      </footer>
    </MaybeShadow>
  );
}
