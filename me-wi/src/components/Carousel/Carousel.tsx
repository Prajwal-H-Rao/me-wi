import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/** Carousel item. scroll-snap. */
export function CarouselItem({ className, children, ...rest }: CarouselItemProps) {
  return <div className={cn('carousel-item', className)} {...rest}>{children}</div>;
}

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
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
  children,
  ...rest
}: CarouselProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'carousel', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('carousel', resolved.className, className, `carousel-${snap}`, vertical && 'carousel-vertical')} style={resolved.style} {...rest}>
        {children}
      </div>
    </MaybeShadow>
  );
}
