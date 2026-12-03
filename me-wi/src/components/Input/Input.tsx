import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className'>,
    BaseProps {}

/** Text input. Sizes `s/m/l`, custom, colors, themes, shadow DOM. */
export function Input({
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
  type = 'text',
  ...rest
}: InputProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'input', colorVar: '--input-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <input id={id} type={type} data-theme={theme} className={cn('input', resolved.className)} style={resolved.style} {...rest} />
    </MaybeShadow>
  );
}
