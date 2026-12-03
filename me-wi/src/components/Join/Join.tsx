import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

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
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant, className, style }, { classPrefix: 'join', colorVar: '--me-wi-color' });
  // className consumed by resolveStyles
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('join', resolved.className, className, orientation === 'vertical' && 'join-vertical')}
        style={resolved.style}
        {...rest}
      >
        {children}
      </div>
    </MaybeShadow>
  );
}
