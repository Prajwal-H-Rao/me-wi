import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>, BaseProps {
    label?: string;
}
/** Radio. */
export declare function Radio({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, label, ...rest }: RadioProps): import("react").JSX.Element;
