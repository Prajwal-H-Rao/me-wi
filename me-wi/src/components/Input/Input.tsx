import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className'>,
    BaseProps {}

/** Text input. Sizes `s/m/l`, custom sizes, colors, themes. */
export function Input({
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
  type = 'text',
  ...rest
}: InputProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'input', colorVar: '--input-color' },
  );

  return (
    <>
      <input id={id} type={type} data-theme={theme} className={cn('input', resolved.className)} style={resolved.style} {...rest} />
    </>
  );
}
