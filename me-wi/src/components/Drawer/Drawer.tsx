import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface DrawerProps extends BaseProps {
  /** Open state. */
  open?: boolean;
  /** Called when overlay or close button is used. */
  onClose?: () => void;
  /** Side content. */
  side?: ReactNode;
  /** Side. */
  sidePosition?: 'left' | 'right';
  /** Responsive. Keep open on large screens. */
  responsive?: boolean;
  children?: ReactNode;
}

/** Drawer. Controlled. No blur. Reliable close. */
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
  open = false,
  onClose,
  side,
  sidePosition = 'left',
  responsive,
  children,
}: DrawerProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant: undefined, className: undefined, style },
    { classPrefix: 'drawer', colorVar: '--me-wi-color' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        data-theme={theme}
        className={cn(
          'drawer',
          'me-wi-drawer',
          className,
          sidePosition === 'right' && 'drawer-end',
          open && 'drawer-open me-wi-drawer-open',
          responsive && 'me-wi-drawer-responsive',
        )}
        style={resolved.style}
        aria-hidden={!open}
      >
        <div className="drawer-content">{children}</div>
        {open ? (
          <div className="drawer-side me-wi-drawer-side" style={{ background: background ?? 'var(--color-base-100)', borderColor, visibility: 'visible', opacity: 1, translate: '0', transform: 'none', pointerEvents: 'auto', zIndex: 50 } as CSSProperties}>
            <button type="button" aria-label="Close drawer" className="drawer-overlay" onClick={onClose} />
            <div className="me-wi-drawer-panel">
              <button type="button" className="me-wi-drawer-close btn btn-sm btn-ghost" aria-label="Close drawer" onClick={onClose}>x</button>
              {side}
            </div>
          </div>
        ) : null}
      </div>
    </MaybeShadow>
  );
}
