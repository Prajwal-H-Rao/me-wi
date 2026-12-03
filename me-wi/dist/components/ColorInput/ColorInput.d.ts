import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface ColorInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>, BaseProps {
}
/** Color input. */
export declare function ColorInput({ size, color, theme, shadow, className, style, id, ...rest }: ColorInputProps): import("react").JSX.Element;
