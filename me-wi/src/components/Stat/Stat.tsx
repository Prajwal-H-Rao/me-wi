import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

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
  className,
  style,
  id,
  children,
  ...rest
}: StatProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'stats', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('stats', resolved.className, className, orientation === 'vertical' && 'stats-vertical')}
        style={resolved.style}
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
