import { LabelHTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface LabelProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
}
/** Label. */
export declare function Label({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, children, ...rest }: LabelProps): import("react").JSX.Element;
