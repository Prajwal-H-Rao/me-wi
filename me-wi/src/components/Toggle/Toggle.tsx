import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>,
    BaseProps {
  label?: string;
}

/** Toggle. */
export function Toggle({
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
  label,
  ...rest
}: ToggleProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'toggle', colorVar: '--input-color' },
  );

  const input = <input id={id} type="checkbox" role="switch" data-theme={theme} className={cn('toggle', resolved.className)} style={resolved.style} {...rest} />;
  if (!label) return <>{input}</>;
  return (
    <>
      <label className="me-wi-check-label">
        {input}
        {label}
      </label>
    </>
  );
}
