import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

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
  variant,
  className,
  style,
  id,
  center,
  children,
  ...rest
}: FooterProps) {
  void size;
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <footer
        id={id}
        data-theme={theme}
        className={cn('footer', 'me-wi-footer', className, center && 'footer-center')}
        style={
          {
            color: foreground,
            background,
            borderColor,
            '--me-wi-color': color,
            ...style,
          } as CSSProperties
        }
        {...rest}
      >
        {children}
      </footer>
    </MaybeShadow>
  );
}
