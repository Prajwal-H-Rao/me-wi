import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
}
/** Badge. Sizes `s/m/l`, custom sizes, colors, themes, shadow DOM. */
export declare function Badge({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, children, ...rest }: BadgeProps): import("react").JSX.Element;
