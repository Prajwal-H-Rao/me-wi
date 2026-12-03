import { TextareaHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'color' | 'style' | 'className'>, BaseProps {
}
/** Textarea. */
export declare function Textarea({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, ...rest }: TextareaProps): import("react").JSX.Element;
