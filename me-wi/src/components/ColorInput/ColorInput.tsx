import type { InputHTMLAttributes } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';

export interface ColorInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>,
    BaseProps {}

/** Color input. */
export function ColorInput({
  size,
  color,
  theme,
  className,
  style,
  id,
  ...rest
}: ColorInputProps) {

  return (
    <>
      <input id={id} type="color" data-theme={theme} className={cn('input me-wi-color-input', className, sizeClass('input', size))} style={style} {...rest} />
    </>
  );
}
