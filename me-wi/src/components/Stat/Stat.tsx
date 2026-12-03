import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
  /** Title. */
  title?: ReactNode;
  /** Value. */
  value?: ReactNode;
  /** Description. */
  description?: ReactNode;
  /** Figure. */
  figure?: ReactNode;
  /** Layout. */
  orientation?: 'horizontal' | 'vertical';
  children?: ReactNode;
}

/** Stat. */
export function Stat({
  title,
  value,
  description,
  figure,
  orientation = 'horizontal',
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
  children,
  ...rest
}: StatProps) {
  void size;
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('stats', className, orientation === 'vertical' && 'stats-vertical')}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
        {...rest}
      >
        <div className="stat">
          {figure ? <div className="stat-figure">{figure}</div> : null}
          {title ? <div className="stat-title">{title}</div> : null}
          {value !== undefined ? <div className="stat-value">{value}</div> : null}
          {description ? <div className="stat-desc">{description}</div> : null}
          {children}
        </div>
      </div>
    </MaybeShadow>
  );
}
