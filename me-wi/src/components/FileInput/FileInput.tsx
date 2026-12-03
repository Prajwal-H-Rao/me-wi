import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface FileInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>,
    BaseProps {}

/** File input. */
export function FileInput({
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
  ...rest
}: FileInputProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'file-input', colorVar: '--input-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <input id={id} type="file" data-theme={theme} className={cn('file-input', resolved.className)} style={resolved.style} {...rest} />
    </MaybeShadow>
  );
}
