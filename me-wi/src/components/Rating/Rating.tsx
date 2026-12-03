import type { CSSProperties } from 'react';
import type { BaseProps, ColorToken } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { tokenToVar } from '../../lib/cssColor';
import { MaybeShadow } from '../../shadow/MaybeShadow';

const KNOWN_BG = new Set<ColorToken>([
  'primary', 'secondary', 'accent', 'tertiary', 'neutral', 'info', 'success', 'warning', 'error', 'base-content',
]);

export type RatingMask = 'star' | 'star-2' | 'heart' | 'circle' | 'square' | 'diamond';

export interface RatingProps extends Omit<BaseProps, 'variant'> {
  /** Value. 0 means empty. */
  value?: number;
  /** Max stars. */
  max?: number;
  /** Change handler. */
  onChange?: (value: number) => void;
  /** Half steps. */
  half?: boolean;
  /** Mask shape. */
  mask?: RatingMask;
  /** Read only. No changes. */
  readOnly?: boolean;
  /** Allow clearing back to 0. */
  clearable?: boolean;
}

/** Rating. Accessible radio group. Refined masks. */
export function Rating({
  value = 0,
  max = 5,
  onChange,
  half,
  mask = 'star-2',
  readOnly,
  clearable,
  size = 'm',
  color = 'primary',
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
}: RatingProps) {
  const name = id ?? 'me-wi-rating';
  const steps = half ? max * 2 : max;

  // Color. Known token -> `bg-<token>`. Custom CSS color -> inline background.
  const known = KNOWN_BG.has(color as ColorToken);
  const colorClass = known ? `bg-${color}` : '';
  const bgColor = known ? undefined : tokenToVar(color);

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        role="radiogroup"
        aria-label="Rating"
        className={cn('rating', 'me-wi-rating', className, sizeClass('rating', size), half && 'rating-half')}
        style={
          {
            '--me-wi-color': tokenToVar(color),
            color: foreground,
            background,
            borderColor,
            ...style,
          } as CSSProperties
        }
      >
        {clearable ? (
          <input
            type="radio"
            name={name}
            className="rating-hidden"
            checked={value === 0}
            disabled={readOnly}
            onChange={() => onChange?.(0)}
            aria-label="No rating"
          />
        ) : null}

        {Array.from({ length: steps }).map((_, i) => {
          const stepValue = half ? (i + 1) / 2 : i + 1;
          const selected = stepValue === value;
          return (
            <input
              key={i}
              type="radio"
              name={name}
              className={cn('mask', `mask-${mask}`, colorClass, half && (i % 2 === 0 ? 'mask-half-1' : 'mask-half-2'))}
              style={{ backgroundColor: bgColor } as CSSProperties}
              checked={selected}
              disabled={readOnly}
              onChange={() => onChange?.(stepValue)}
              aria-label={`${stepValue}`}
              aria-checked={selected}
            />
          );
        })}
      </div>
    </MaybeShadow>
  );
}
