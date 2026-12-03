import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { resolveStyles } from '../../lib/styles';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
  children?: ReactNode;
  /** Add a border. Not combined with shadow. */
  bordered?: boolean;
  /** Add a shadow. Off by default. No hover lift. */
  shadowed?: boolean;
  /** Card title. */
  title?: ReactNode;
  /** Card actions. */
  actions?: ReactNode;
  /** Card image. */
  image?: ReactNode;
}

/** Card. No icon tiles. No hover lift. No glassmorphism. */
export function Card({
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
  bordered,
  shadowed,
  title,
  actions,
  image,
  children,
  ...rest
}: CardProps) {
  const resolved = resolveStyles(
    { size, color, foreground, background, borderColor, variant, className, style },
    { classPrefix: 'card', colorVar: '--me-wi-color', defaultSize: 'm' },
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('card', 'bg-base-100', resolved.className, bordered && !shadowed && 'card-border',
            shadowed && !bordered && 'me-wi-card-shadowed')}
        style={resolved.style}
        {...rest}
      >
        {image}
        <div className="card-body">
          {title ? <h2 className="card-title">{title}</h2> : null}
          {children}
          {actions ? <div className="card-actions">{actions}</div> : null}
        </div>
      </div>
    </MaybeShadow>
  );
}
