import type { ReactNode, SelectHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'color' | 'size' | 'style' | 'className'>,
    BaseProps {
  /** Options. */
  options?: SelectOption[];
  children?: ReactNode;
}

/** Select. */
export function Select({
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
  options,
  children,
  ...rest
}: SelectProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'select', colorVar: '--input-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <select id={id} data-theme={theme} className={cn('select', resolved.className)} style={resolved.style} {...rest}>
        {options?.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
        {children}
      </select>
    </MaybeShadow>
  );
}
