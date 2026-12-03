import type { FieldsetHTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';

export interface FieldsetProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'color' | 'style' | 'className'>, BaseProps {
  /** Legend. */
  legend?: ReactNode;
  children?: ReactNode;
}

/** Fieldset. */
export function Fieldset({
  legend,
  size,
  color,
  theme,
  className,
  style,
  id,
  children,
  ...rest
}: FieldsetProps) {
  void size;
  void color;
  return (
    <>
      <fieldset id={id} data-theme={theme} className={cn('fieldset', className)} style={style} {...rest}>
        {legend ? <legend className="fieldset-legend">{legend}</legend> : null}
        {children}
      </fieldset>
    </>
  );
}
