import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface RadialProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Percent 0-100. */
  value: number;
  /** Content. */
  children?: ReactNode;
  /** Thickness. */
  thickness?: string;
}

/** Radial progress. */
export function RadialProgress({
  value,
  size,
  color = 'primary',
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  variant,
  className,
  style,
  id,
  thickness,
  children,
  ...rest
}: RadialProgressProps) {
  void variant;
  const sizeLength = sizeToLength(size);
  const styles: CSSProperties = {
    '--value': value,
    '--size': sizeLength,
    '--thickness': thickness ?? `calc(${sizeLength} / 10)`,
    color: colorTokenToVar(color),
    background,
    borderColor,
    ...style,
  } as CSSProperties;

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('radial-progress', className)} style={styles} role="progressbar" aria-valuenow={value} {...rest}>
        {children ?? `${Math.round(value)}%`}
      </div>
    </MaybeShadow>
  );
}

function sizeToLength(size: BaseProps['size']): string {
  if (typeof size === 'number') return `${size}px`;
  const map: Record<string, string> = { s: '3rem', m: '4rem', l: '5rem' };
  return map[size as string] ?? ((size as string) || '4rem');
}

function colorTokenToVar(color: string): string {
  const known = ['primary', 'secondary', 'accent', 'tertiary', 'neutral', 'info', 'success', 'warning', 'error'];
  return known.includes(color) ? `var(--color-${color})` : color;
}
