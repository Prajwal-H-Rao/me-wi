import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Image src. */
  src?: string;
  /** Alt text. */
  alt?: string;
  /** Initials or fallback. */
  children?: ReactNode;
  /** Shape. */
  shape?: 'circle' | 'square';
  /** Online status. Not a pulsing dot. */
  status?: 'online' | 'offline';
  /** Ring. */
  ring?: boolean;
}

/** Avatar. Sizes `s/m/l`, custom. */
export function Avatar({
  src,
  alt = '',
  size = 'm',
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
  shape = 'circle',
  status,
  ring,
  children,
  ...rest
}: AvatarProps) {
  void variant;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn(
          'avatar',
          className,
          sizeClass('avatar', size),
          shape === 'square' && 'avatar-square',
          status === 'online' && 'online',
          status === 'offline' && 'offline',
          ring && 'avatar-ring',
          !src && 'avatar-placeholder',
        )}
        style={{ color: foreground, '--me-wi-color': color, ...style } as CSSProperties}
        {...rest}
      >
        <div
          className={cn(shape === 'circle' ? 'rounded-full' : 'rounded', sizeClass('w', size))}
          style={{ background, borderColor, '--me-wi-size': sizeToLength(size) } as CSSProperties}
        >
          {src ? <img src={src} alt={alt} /> : <span>{children}</span>}
        </div>
      </div>
    </MaybeShadow>
  );
}

function sizeToLength(size: BaseProps['size']): string {
  if (typeof size === 'number') return `${size}px`;
  const map: Record<string, string> = { s: '2rem', m: '3rem', l: '4rem' };
  return map[size as string] ?? (size as string);
}
