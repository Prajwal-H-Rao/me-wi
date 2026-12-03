import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface MenuProps extends Omit<HTMLAttributes<HTMLUListElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
  children?: ReactNode;
  /** Layout. */
  orientation?: 'vertical' | 'horizontal';
  /** Responsive. `mobile` uses a passed `mobileOrientation`. */
  mobileOrientation?: 'vertical' | 'horizontal';
  /** Title. */
  title?: ReactNode;
}

/** Menu list. */
export function Menu({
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
  id,
  orientation = 'vertical',
  mobileOrientation,
  title,
  children,
  ...rest
}: MenuProps) {
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <ul
        id={id}
        data-theme={theme}
        className={cn(
          'menu',
          'me-wi-menu',
          className,
          sizeClass('menu', size),
          orientation === 'horizontal' && 'menu-horizontal',
          mobileOrientation && `me-wi-menu-mobile-${mobileOrientation}`,
        )}
        style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}
        {...rest}
      >
        {title ? <li className="menu-title">{title}</li> : null}
        {children}
      </ul>
    </MaybeShadow>
  );
}

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Active state. */
  active?: boolean;
  /** Disabled. */
  disabled?: boolean;
}

/** Menu item. */
export function MenuItem({
  active,
  disabled,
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
  id,
  children,
  ...rest
}: MenuItemProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'menu', colorVar: '--me-wi-color' },
  );
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <li
        id={id}
        data-theme={theme}
        className={cn(className, active && 'menu-active me-wi-menu-active', disabled && 'menu-disabled me-wi-menu-disabled', resolved.className)}
        style={resolved.style}
        {...rest}
      >
        {children}
      </li>
    </MaybeShadow>
  );
}
