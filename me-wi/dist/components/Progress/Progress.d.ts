import { HTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface ProgressProps extends Omit<HTMLAttributes<HTMLProgressElement>, 'color' | 'size' | 'style' | 'className'>, BaseProps {
    /** Value. */
    value?: number;
    /** Max. */
    max?: number;
}
/** Progress bar. */
export declare function Progress({ value, max, size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, ...rest }: ProgressProps): import("react").JSX.Element;
