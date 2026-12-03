import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps, ColorToken } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { tokenToVar } from '../../lib/cssColor';

const KNOWN_STEP_TOKENS = new Set<ColorToken>([
  'primary', 'secondary', 'accent', 'tertiary', 'neutral', 'info', 'success', 'warning', 'error'
]);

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
  const isKnown = KNOWN_STEP_TOKENS.has(color as ColorToken);
  const stepColorClass = isKnown ? `step-${color}` : '';

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <ul
        id={id}
        data-theme={theme}
        className={cn('steps', className, orientation === 'vertical' && 'steps-vertical')}
        style={{ color: foreground, background, borderColor, '--me-wi-color': tokenToVar(color), '--step-bg': isKnown ? undefined : tokenToVar(color), ...style } as CSSProperties}
      >
        {items.map((item, index) => (
          <li
            key={index}
            className={cn('step', (item.done || item.active) && stepColorClass, item.active && 'me-wi-step-active')}
            data-content={item.active ? '●' : undefined}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </MaybeShadow>
  );
}