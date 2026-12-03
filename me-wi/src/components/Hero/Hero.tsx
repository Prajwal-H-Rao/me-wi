import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface HeroProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
  children?: ReactNode;
  /** Title. */
  title?: ReactNode;
  /** Subtitle. */
  subtitle?: ReactNode;
  /** Actions. */
  actions?: ReactNode;
  /** Alignment. Default start, not forced center. */
  align?: 'start' | 'center' | 'end';
  /** Background. Any CSS. No gradient blobs. */
  heroBackground?: string;
}

/** Hero layout. No gradient headline. No pulsing dot. No stat counters. */
export function Hero({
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
  title,
  subtitle,
  actions,
  align = 'start',
  heroBackground,
  children,
  ...rest
}: HeroProps) {
  void size;
  void color;
  void foreground;
  void borderColor;
  void variant;
  const backgroundStyle = background ?? heroBackground;

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('hero', className, `hero-${align}`)}
        style={
          {
            background: backgroundStyle,
            color: foreground,
            '--me-wi-size': sizeToLength(size),
            ...style,
          } as CSSProperties
        }
        {...rest}
      >
        <div className="hero-content">
          <div className="hero-inner">
            {title ? <h1 className="hero-title">{title}</h1> : null}
            {subtitle ? <p className="hero-subtitle">{subtitle}</p> : null}
            {children}
            {actions ? <div className="hero-actions">{actions}</div> : null}
          </div>
        </div>
      </div>
    </MaybeShadow>
  );
}

function sizeToLength(size: BaseProps['size']): string | undefined {
  if (size == null) return undefined;
  if (typeof size === 'number') return `${size}px`;
  const map: Record<string, string> = { s: '0.5rem', m: '1rem', l: '1.5rem' };
  return map[size] ?? size;
}
