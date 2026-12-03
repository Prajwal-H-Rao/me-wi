import { InputHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface RangeProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'color' | 'size' | 'style' | 'className' | 'type'>, BaseProps {
}
/** Range slider. */
export declare function Range({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, ...rest }: RangeProps): import("react").JSX.Element;
