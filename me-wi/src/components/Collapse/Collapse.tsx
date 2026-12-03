import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';

export interface CollapseProps extends Omit<BaseProps, 'variant'> {
  /** Title. */
  title: ReactNode;
  /** Content. */
  children?: ReactNode;
  /** Open. */
  open?: boolean;
  /** Arrow. */
  arrow?: boolean;
}

/** Collapse. */
export function Collapse({
  title,
  children,
  open,
  arrow,
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  className,
  style,
  id,
}: CollapseProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'collapse', colorVar: '--me-wi-color' });
  return (
    <>
      <details id={id} data-theme={theme} className={cn('collapse', resolved.className, className, arrow && 'collapse-arrow')} open={open} style={resolved.style}>
        <summary className="collapse-title">{title}</summary>
        <div className="collapse-content">{children}</div>
      </details>
    </>
  );
}
