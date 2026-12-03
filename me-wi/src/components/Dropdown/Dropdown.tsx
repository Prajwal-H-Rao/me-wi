import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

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
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'dropdown', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <details
        id={id}
        data-theme={theme}
        className={cn('dropdown', resolved.className, className, `dropdown-${position}`, align && `dropdown-${align}`, hover && 'dropdown-hover', open && 'dropdown-open')}
        open={open}
        style={resolved.style}
      >
        <summary className="dropdown-trigger" style={{ listStyle: 'none' }}>{trigger}</summary>
        <div className="dropdown-content" style={{ background }}>{children}</div>
      </details>
    </MaybeShadow>
  );
}
