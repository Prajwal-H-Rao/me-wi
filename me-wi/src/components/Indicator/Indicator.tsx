import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface IndicatorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Indicator content. */
  item: ReactNode;
  /** Position. */
  position?: 'top-start' | 'top-center' | 'top-end' | 'middle-start' | 'middle-center' | 'middle-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
  children?: ReactNode;
}

/** Indicator. No pulsing dot. */
export function Indicator({
  item,
  position = 'top-end',
  size,
  color,
  theme,
  shadow,
  className,
  style,
  id,
  children,
  ...rest
}: IndicatorProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('indicator', className)} style={style as CSSProperties} {...rest}>
        <span className={cn('indicator-item', `indicator-${position}`)}>{item}</span>
        {children}
      </div>
    </MaybeShadow>
  );
}
