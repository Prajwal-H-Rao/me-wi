import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'size' | 'style' | 'className' | 'variant'>,
    BaseProps {
  children?: ReactNode;
  /** Block style. Width 100%. */
  block?: boolean;
  /** Square shape. */
  square?: boolean;
  /** Circle shape. */
  circle?: boolean;
  /** Wide shape. */
  wide?: boolean;
}

/** Button. Sizes `s/m/l`, custom sizes, colors, themes, shadow DOM. */
export function Button({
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
  block,
  square,
  circle,
  wide,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'btn', colorVar: '--btn-color', contentVar: '--btn-fg' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <button
        id={id}
        type={type}
        data-theme={theme}
        className={cn(
          'btn',
          resolved.className,
          block && 'btn-block',
          square && 'btn-square',
          circle && 'btn-circle',
          wide && 'btn-wide',
        )}
        style={resolved.style}
        {...rest}
      >
        {children}
      </button>
    </MaybeShadow>
  );
}
