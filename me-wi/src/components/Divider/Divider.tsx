import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { tokenToVar } from '../../lib/cssColor';

export interface DividerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Orientation. */
  orientation?: 'horizontal' | 'vertical';
  /** Where the label sits. */
  placement?: 'start' | 'end';
}

/** Divider. */
export function Divider({
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  variant,
  className,
  style,
  id,
  orientation = 'horizontal',
  placement,
  children,
  ...rest
}: DividerProps) {
  void size;
  void variant;
  void background;
  return (
    <>
      <div
        id={id}
        role="separator"
        data-theme={theme}
        className={cn(
          'divider',
          className,
          orientation === 'vertical' && 'divider-horizontal',
          placement === 'start' && 'divider-start',
          placement === 'end' && 'divider-end',
        )}
        style={{ color: foreground, borderColor: borderColor ?? tokenToVar(color), ...style }}
        {...rest}
      >
        {children}
      </div>
    </>
  );
}
