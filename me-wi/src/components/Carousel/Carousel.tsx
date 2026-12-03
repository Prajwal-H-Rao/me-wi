import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface CarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Snap. */
  snap?: 'start' | 'center' | 'end';
  /** Vertical. */
  vertical?: boolean;
}

/** Carousel. No auto motion. */
export function Carousel({
  snap = 'start',
  vertical,
  size,
  color,
  theme,
  shadow,
  className,
  style,
  id,
  children,
  ...rest
}: CarouselProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('carousel', className, `carousel-${snap}`, vertical && 'carousel-vertical')} style={style as CSSProperties} {...rest}>
        {children}
      </div>
    </MaybeShadow>
  );
}
