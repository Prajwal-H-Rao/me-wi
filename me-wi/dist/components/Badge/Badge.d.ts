import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
}
/** Badge. Sizes `s/m/l`, custom sizes, colors, themes. */
export declare function Badge({ size, color, foreground, background, borderColor, theme, variant, className, style, id, children, ...rest }: BadgeProps): import("react").JSX.Element;
