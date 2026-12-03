import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>,
    BaseProps {
  /** Label. */
  label?: string;
}

/** Checkbox. */
export function Checkbox({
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
}: CheckboxProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'checkbox', colorVar: '--input-color' },
  );

  const input = <input id={id} type="checkbox" data-theme={theme} className={cn('checkbox', resolved.className)} style={resolved.style} {...rest} />;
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
