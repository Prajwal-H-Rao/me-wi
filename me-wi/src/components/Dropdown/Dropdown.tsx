import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface DropdownProps extends Omit<BaseProps, 'variant'> {
  /** Trigger. */
  trigger: ReactNode;
  /** Content. */
  children?: ReactNode;
  /** Open state. Uncontrolled if omitted. */
  open?: boolean;
  /** Position. */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Align. */
  align?: 'start' | 'end';
  /** Open on hover. */
  hover?: boolean;
}

/** Dropdown. */
export function Dropdown({
  trigger,
  children,
  open,
  position = 'bottom',
  align,
  hover,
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
}: DropdownProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <details
        id={id}
        data-theme={theme}
        className={cn('dropdown', className, `dropdown-${position}`, align && `dropdown-${align}`, hover && 'dropdown-hover', open && 'dropdown-open')}
        open={open}
        style={{ color: foreground, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
      >
        <summary className="dropdown-trigger" style={{ listStyle: 'none' }}>{trigger}</summary>
        <div className="dropdown-content" style={{ background }}>{children}</div>
      </details>
    </MaybeShadow>
  );
}
