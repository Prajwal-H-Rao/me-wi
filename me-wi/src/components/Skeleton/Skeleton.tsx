import type { CSSProperties, HTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Width. */
  width?: string;
  /** Height. */
  height?: string;
  /** Circle. */
  circle?: boolean;
}

/** Skeleton. */
export function Skeleton({
  size,
  color,
  background,
  theme,
  className,
  style,
  id,
  width,
  height,
  circle,
  ...rest
}: SkeletonProps) {

  return (
    <>
      <div
        id={id}
        data-theme={theme}
        className={cn('skeleton', className, circle && 'rounded-full')}
        style={{ width, height, background, ...style } as CSSProperties}
        aria-hidden="true"
        {...rest}
      />
    </>
  );
}
