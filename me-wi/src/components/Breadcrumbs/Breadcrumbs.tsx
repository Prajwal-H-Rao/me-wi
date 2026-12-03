import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface BreadcrumbItem {
  /** Label. */
  label: ReactNode;
  /** Href. */
  href?: string;
  /** Current. */
  current?: boolean;
}

export interface BreadcrumbsProps extends Omit<BaseProps, 'variant'> {
  /** Items. */
  items: BreadcrumbItem[];
  /** Separator. */
  separator?: ReactNode;
}

/** Breadcrumbs. */
export function Breadcrumbs({
  items,
  separator,
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
}: BreadcrumbsProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'breadcrumbs', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <nav id={id} data-theme={theme} aria-label="Breadcrumb" className={cn('breadcrumbs', resolved.className, className)} style={resolved.style}>
        <ul>
          {items.map((item, index) => (
            <li key={index} aria-current={item.current ? 'page' : undefined}>
              {item.href && !item.current ? <a href={item.href}>{item.label}</a> : item.label}
              {separator ? <span aria-hidden="true" className="me-wi-breadcrumb-sep">{separator}</span> : null}
            </li>
          ))}
        </ul>
      </nav>
    </MaybeShadow>
  );
}
