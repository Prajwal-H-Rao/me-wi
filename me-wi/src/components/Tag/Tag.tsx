import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Removable. Renders a remove button. */
  onRemove?: () => void;
}

/** Tag. */
export function Tag({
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
  onRemove,
  children,
  ...rest
}: TagProps) {
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <span
        id={id}
        data-theme={theme}
        className={cn('badge', 'me-wi-tag', className, sizeClass('badge', size), variant && `badge-${variant}`)}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
        {...rest}
      >
        {children}
        {onRemove ? (
          <button type="button" aria-label="Remove" className="me-wi-tag-remove" onClick={onRemove}>
            x
          </button>
        ) : null}
      </span>
    </MaybeShadow>
  );
}
