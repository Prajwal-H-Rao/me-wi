import type { HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
}

/** Avatar group. */
export function AvatarGroup({
  size,
  color,
  theme,
  shadow,
  className,
  style,
  id,
  children,
  ...rest
}: AvatarGroupProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('avatar-group', className)} style={style} {...rest}>
        {children}
      </div>
    </MaybeShadow>
  );
}
