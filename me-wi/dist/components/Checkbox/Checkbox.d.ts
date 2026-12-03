import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>, BaseProps {
    /** Label. */
    label?: string;
}
/** Checkbox. */
export declare function Checkbox({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, label, ...rest }: CheckboxProps): import("react").JSX.Element;
