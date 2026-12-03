import type { CSSProperties, HTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface LoadingProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Style. */
  kind?: 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';
}

/** Loading. */
export function Loading({
  size,
  color,
  foreground,
  theme,
  shadow,
  className,
  style,
  id,
  kind = 'spinner',
  ...rest
}: LoadingProps) {
  void foreground;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <span
        id={id}
        data-theme={theme}
        className={cn('loading', `loading-${kind}`, className, sizeClass('loading', size))}
        style={{ color: colorTokenToVar(color), '--me-wi-color': color, ...style } as CSSProperties}
        role="status"
        aria-label="Loading"
        {...rest}
      />
    </MaybeShadow>
  );
}

function colorTokenToVar(color: string | undefined): string | undefined {
  if (!color) return undefined;
  const known = ['primary', 'secondary', 'accent', 'tertiary', 'neutral', 'info', 'success', 'warning', 'error'];
  return known.includes(color) ? `var(--color-${color})` : color;
}
