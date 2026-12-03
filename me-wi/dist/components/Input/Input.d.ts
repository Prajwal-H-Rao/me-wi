import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className'>, BaseProps {
}
/** Text input. Sizes `s/m/l`, custom sizes, colors, themes. */
export declare function Input({ size, color, foreground, background, borderColor, theme, variant, className, style, id, type, ...rest }: InputProps): import("react").JSX.Element;
