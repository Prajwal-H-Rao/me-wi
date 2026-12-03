import { ReactNode } from 'react';
import { BaseProps } from '../../types';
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
export declare function Field({ label, helper, error, required, size, color, theme, shadow, className, style, id, children, }: FieldProps): import("react").JSX.Element;
