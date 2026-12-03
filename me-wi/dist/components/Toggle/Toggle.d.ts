import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>, BaseProps {
    label?: string;
}
/** Toggle. */
export declare function Toggle({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, label, ...rest }: ToggleProps): import("react").JSX.Element;
