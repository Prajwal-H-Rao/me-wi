import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps, Size } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface BottomNavItem {
  /** Value. */
  value: string;
  /** Label. */
  label?: ReactNode;
  /** Icon. */
  icon?: ReactNode;
  /** Disabled. */
  disabled?: boolean;
}

export interface BottomNavProps extends Omit<BaseProps, 'variant'> {
  /** Items. */
  items: BottomNavItem[];
  /** Active value. */
  value?: string;
  /** Change handler. */
  onChange?: (value: string) => void;
  /** Show on mobile only. */
  mobileOnly?: boolean;
  size?: Size;
}

/** Bottom navigation. Mobile tabs. */
export function BottomNav({
  items,
  value,
  onChange,
  size = 'm',
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
  mobileOnly,
}: BottomNavProps) {
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <nav
        id={id}
        data-theme={theme}
        className={cn('dock', 'me-wi-bottom-nav', className, sizeClass('dock', size), mobileOnly && 'me-wi-bottom-nav-mobile-only')}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
      >
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            className={cn(item.value === value && 'active', item.disabled && 'disabled')}
            disabled={item.disabled}
            aria-current={item.value === value ? 'page' : undefined}
            onClick={() => onChange?.(item.value)}
          >
            {item.icon}
            {item.label ? <span className="btm-nav-label">{item.label}</span> : null}
          </button>
        ))}
      </nav>
    </MaybeShadow>
  );
}
