import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';

export interface RangeProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>,
    BaseProps {}

/** Range slider. */
export function Range({
  size,
  color = 'primary',
  foreground,
  background,
  borderColor,
  theme,
  variant,
  className,
  style,
  id,
  ...rest
}: RangeProps) {

  const resolved = resolveStyles({ size, color, className, style }, { classPrefix: 'range', colorVar: '--range-color' });

  return (
    <>
      <input id={id} type="range" data-theme={theme} className={cn('range', resolved.className)} style={{ ...resolved.style, background }} {...rest} />
    </>
  );
}
