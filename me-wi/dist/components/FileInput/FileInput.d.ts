import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface FileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>, BaseProps {
}
/** File input. */
export declare function FileInput({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, ...rest }: FileInputProps): import("react").JSX.Element;
