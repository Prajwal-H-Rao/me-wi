import type { TextareaHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'color' | 'style' | 'className'>,
    BaseProps {}

/** Textarea. */
export function Textarea({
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
}: TextareaProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'textarea', colorVar: '--input-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <textarea id={id} data-theme={theme} className={cn('textarea', resolved.className)} style={resolved.style} {...rest} />
    </MaybeShadow>
  );
}
