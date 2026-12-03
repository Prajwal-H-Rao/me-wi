import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface NavbarProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Left slot. */
  start?: ReactNode;
  /** Center slot. */
  center?: ReactNode;
  /** Right slot. */
  end?: ReactNode;
  /** Sticky top. */
  sticky?: boolean;
  /** Responsive. `mobile` shows `start` + `end`. */
  responsive?: boolean;
}

/** Navbar. No glassmorphism. Responsive slots. */
export function Navbar({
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
  start,
  center,
  end,
  sticky,
  responsive,
  children,
  ...rest
}: NavbarProps) {
  void variant;
  const styles: CSSProperties = {
    ...(size != null ? ({ '--me-wi-size': sizeToLength(size) } as CSSProperties) : {}),
    color: foreground,
    background,
    borderColor,
    ...({ '--me-wi-color': color } as CSSProperties),
    ...style,
  };

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <nav
        id={id}
        data-theme={theme}
        className={cn('navbar', 'me-wi-navbar', className, sticky && 'me-wi-navbar-sticky', responsive && 'me-wi-navbar-responsive')}
        style={styles}
        {...rest}
      >
        <div className="navbar-start">{start}</div>
        {center ? <div className="navbar-center">{center}</div> : null}
        <div className="navbar-end">{end}</div>
        {children}
      </nav>
    </MaybeShadow>
  );
}

function sizeToLength(size: BaseProps['size']): string {
  if (typeof size === 'number') return `${size}px`;
  const map: Record<string, string> = { s: '0.5rem', m: '1rem', l: '1.5rem' };
  return map[size as string] ?? (size as string);
}
