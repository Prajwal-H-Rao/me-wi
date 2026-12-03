import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'content'>, BaseProps {
  /** Tooltip text. */
  content: ReactNode;
  /** Position. */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Force open. */
  open?: boolean;
  children?: ReactNode;
}

/** Tooltip. */
export function Tooltip({
  content,
  position = 'top',
  open,
  size,
  color = 'neutral',
  theme,
  shadow,
  className,
  style,
  id,
  children,
  ...rest
}: TooltipProps) {
  void size;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('tooltip', className, `tooltip-${position}`, open && 'tooltip-open', `tooltip-${color}`)}
        data-tip={typeof content === 'string' ? content : undefined}
        style={style as CSSProperties}
        {...rest}
      >
        {typeof content === 'string' ? null : <span className="tooltip-content">{content}</span>}
        {children}
      </div>
    </MaybeShadow>
  );
}
