import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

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
  theme,
  shadow,
  className,
  style,
  id,
}: CollapseProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <details id={id} data-theme={theme} className={cn('collapse', className, arrow && 'collapse-arrow')} open={open} style={style}>
        <summary className="collapse-title">{title}</summary>
        <div className="collapse-content">{children}</div>
      </details>
    </MaybeShadow>
  );
}
