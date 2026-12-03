import type { CSSProperties } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface RatingProps extends Omit<BaseProps, 'variant'> {
  /** Value. */
  value?: number;
  /** Max stars. */
  max?: number;
  /** Change handler. */
  onChange?: (value: number) => void;
  /** Half steps. */
  half?: boolean;
  /** Mask shape. */
  mask?: 'star' | 'star-2' | 'heart' | 'circle' | 'square' | 'diamond';
  /** Read only. */
  readOnly?: boolean;
}

/** Rating. */
export function Rating({
  value = 0,
  max = 5,
  onChange,
  half,
  mask = 'star-2',
  readOnly,
  size,
  color = 'primary',
  theme,
  shadow,
  className,
  id,
}: RatingProps) {
  const name = id ?? 'me-wi-rating';
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('rating', className, sizeClass('rating', size), half && 'rating-half', `mask-${mask}`)} style={{ '--me-wi-color': color } as CSSProperties}>
        {Array.from({ length: half ? max * 2 : max }).map((_, i) => {
          const stepValue = half ? (i + 1) / 2 : i + 1;
          return (
            <input
              key={i}
              type="radio"
              name={name}
              className={cn(`mask`, `mask-${mask}`, `bg-${color}`, half && (i % 2 === 0 ? 'mask-half-1' : 'mask-half-2'))}
              checked={stepValue === value}
              disabled={readOnly}
              onChange={() => onChange?.(stepValue)}
              aria-label={`${stepValue}`}
            />
          );
        })}
      </div>
    </MaybeShadow>
  );
}
