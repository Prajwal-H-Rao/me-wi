import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { tokenToVar } from '../../lib/cssColor';

export interface StepItem {
  /** Label. */
  label: ReactNode;
  /** Content. */
  content?: ReactNode;
  /** Done. */
  done?: boolean;
  /** Active. */
  active?: boolean;
}

export interface StepsProps extends Omit<BaseProps, 'variant'> {
  /** Steps. */
  items: StepItem[];
  /** Orientation. */
  orientation?: 'horizontal' | 'vertical';
}

/** Steps. Progress. */
export function Steps({
  items,
  orientation = 'horizontal',
  size,
  color = 'primary',
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
}: StepsProps) {
  void size;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <ul
        id={id}
        data-theme={theme}
        className={cn('steps', className, orientation === 'vertical' && 'steps-vertical')}
        style={{ color: foreground, background, borderColor, '--me-wi-color': tokenToVar(color), ...style } as CSSProperties}
      >
        {items.map((item, index) => (
          <li
            key={index}
            className={cn('step', (item.done || item.active) && `step-${color}`, item.active && 'me-wi-step-active')}
            data-content={item.active ? '●' : undefined}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </MaybeShadow>
  );
}
