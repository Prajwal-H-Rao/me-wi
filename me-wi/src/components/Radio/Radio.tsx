import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>,
    BaseProps {
  label?: string;
}

/** Radio. */
export function Radio({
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
  label,
  ...rest
}: RadioProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'radio', colorVar: '--input-color' },
  );

  const input = <input id={id} type="radio" data-theme={theme} className={cn('radio', resolved.className)} style={resolved.style} {...rest} />;
  if (!label) return <MaybeShadow shadow={shadow} theme={theme}>{input}</MaybeShadow>;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <label className="me-wi-check-label">
        {input}
        {label}
      </label>
    </MaybeShadow>
  );
}
