import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface DrawerProps extends BaseProps {
  /** Open state. */
  open?: boolean;
  /** Called when overlay is clicked. */
  onClose?: () => void;
  /** Side content. */
  side?: ReactNode;
  /** Side. */
  sidePosition?: 'left' | 'right';
  /** Responsive. Keep open on large screens. */
  responsive?: boolean;
  children?: ReactNode;
  id?: string;
}

/** Drawer. Controlled. No blur. */
export function Drawer({
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id = 'me-wi-drawer',
  open = false,
  onClose,
  side,
  sidePosition = 'left',
  responsive,
  children,
}: DrawerProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'drawer', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        data-theme={theme}
        className={cn(
          'drawer',
          className,
          sidePosition === 'right' && 'drawer-end',
          open && 'drawer-open',
          responsive && 'me-wi-drawer-responsive',
        )}
        style={resolved.style}
      >
        <input id={id} type="checkbox" className="drawer-toggle" checked={open} readOnly aria-hidden="true" tabIndex={-1} />
        <div className="drawer-content">{children}</div>
        <div className="drawer-side" style={{ background, borderColor }}>
          <label htmlFor={id} aria-label="Close drawer" className="drawer-overlay" onClick={onClose} />
          {side}
        </div>
      </div>
    </MaybeShadow>
  );
}

