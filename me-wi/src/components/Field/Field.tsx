import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export interface FieldProps extends Omit<BaseProps, 'variant'> {
  /** Label. */
  label?: ReactNode;
  /** Helper text. */
  helper?: ReactNode;
  /** Error message. */
  error?: ReactNode;
  /** Required. */
  required?: boolean;
  /** Control. */
  children?: ReactNode;
}

/** Field. Label + control + helper + error. */
export function Field({
  label,
  helper,
  error,
  required,
  size,
  color,
  theme,
  shadow,
  className,
  style,
  id,
  children,
}: FieldProps) {
  void size;
  void color;
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div data-theme={theme} className={cn('fieldset', 'me-wi-field', className)} style={style}>
        {label ? (
          <label className="fieldset-legend" htmlFor={id}>
            {label}
            {required ? <span aria-hidden="true"> *</span> : null}
          </label>
        ) : null}
        {children}
        {error ? (
          <p className="me-wi-field-error" role="alert">{error}</p>
        ) : helper ? (
          <p className="me-wi-field-helper">{helper}</p>
        ) : null}
      </div>
    </MaybeShadow>
  );
}
