import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';

const DRAWER_TRANSITION_DURATION = 220;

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
  className,
  style,
  open = false,
  onClose,
  side,
  sidePosition = 'left',
  responsive,
  children,
}: DrawerProps) {
  const [isMounted, setIsMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setIsMounted(true);
      return;
    }

    if (!isMounted) return;
    const timer = setTimeout(() => setIsMounted(false), DRAWER_TRANSITION_DURATION);
    return () => clearTimeout(timer);
  }, [open, isMounted]);

  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant: undefined, className: undefined, style },
    { classPrefix: 'drawer', colorVar: '--me-wi-color' },
  );

  return (
    <>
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
        {open || isMounted ? (
          <div
            className={cn('drawer-side', 'me-wi-drawer-side', !open && 'me-wi-drawer-side-closing')}
            style={{ background: background ?? 'var(--color-base-100)', borderColor, zIndex: 50 } as CSSProperties}
          >
            <button type="button" aria-label="Close drawer" className="drawer-overlay" onClick={onClose} />
            <div className="me-wi-drawer-panel">
              <button type="button" className="me-wi-drawer-close btn btn-sm btn-ghost" aria-label="Close drawer" onClick={onClose}>x</button>
              {side}
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
