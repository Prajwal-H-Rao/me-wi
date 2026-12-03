import type { CSSProperties, HTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLProgressElement>, 'color' | 'size' | 'style' | 'className'>, BaseProps {
  /** Value. */
  value?: number;
  /** Max. */
  max?: number;
}

/** Progress bar. */
export function Progress({
  value,
  max = 100,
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
  ...rest
}: ProgressProps) {
  void foreground;
  void borderColor;
  void variant;
  const resolved = resolveStyles(
    { size, color, background, className, style },
    { classPrefix: 'progress', colorVar: '--progress-color', sizePrefix: 'progress' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <progress
        id={id}
        data-theme={theme}
        className={cn('progress', resolved.className)}
        style={{ ...resolved.style, background, '--me-wi-color': color } as CSSProperties}
        value={value ?? 0}
        max={max}
        {...rest}
      />
    </MaybeShadow>
  );
}
