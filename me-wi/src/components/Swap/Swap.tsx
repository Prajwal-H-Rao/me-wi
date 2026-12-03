import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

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
  theme,
  shadow,
  className,
  style,
  id,
}: SwapProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <label id={id} data-theme={theme} className={cn('swap', className, animation === 'rotate' && 'swap-rotate', animation === 'flip' && 'swap-flip', active && 'swap-active')} style={style as CSSProperties}>
        <input type="checkbox" checked={active} onChange={(e) => onChange?.(e.target.checked)} aria-hidden="true" />
        <span className="swap-on">{on}</span>
        <span className="swap-off">{off}</span>
      </label>
    </MaybeShadow>
  );
}
