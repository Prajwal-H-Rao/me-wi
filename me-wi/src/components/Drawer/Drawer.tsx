import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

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
  variant,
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
  void color;
  void variant;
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
        style={{ color: foreground, '--me-wi-size': sizeToLength(size), ...style } as CSSProperties}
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

function sizeToLength(size: BaseProps['size']): string | undefined {
  if (size == null) return undefined;
  if (typeof size === 'number') return `${size}px`;
  const map: Record<string, string> = { s: '12rem', m: '16rem', l: '20rem' };
  return map[size] ?? size;
}
