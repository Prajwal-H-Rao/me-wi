import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface SwapProps extends Omit<BaseProps, 'variant'> {
  /** On state. */
  on: ReactNode;
  /** Off state. */
  off: ReactNode;
  /** Active. */
  active?: boolean;
  /** Change handler. */
  onChange?: (active: boolean) => void;
  /** Animation. No hover scaling. */
  animation?: 'rotate' | 'flip' | 'none';
}

/** Swap two states. */
export function Swap({
  on,
  off,
  active = false,
  onChange,
  animation = 'none',
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
}: SwapProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'swap', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <label id={id} data-theme={theme} className={cn('swap', resolved.className, className, animation === 'rotate' && 'swap-rotate', animation === 'flip' && 'swap-flip', active && 'swap-active')} style={resolved.style}>
        <input type="checkbox" checked={active} onChange={(e) => onChange?.(e.target.checked)} aria-hidden="true" />
        <span className="swap-on">{on}</span>
        <span className="swap-off">{off}</span>
      </label>
    </MaybeShadow>
  );
}
