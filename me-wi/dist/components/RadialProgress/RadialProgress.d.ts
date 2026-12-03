import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface RadialProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Percent 0-100. */
    value: number;
    /** Content. */
    children?: ReactNode;
    /** Thickness. */
    thickness?: string;
}
/** Radial progress. */
export declare function RadialProgress({ value, size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, thickness, children, ...rest }: RadialProgressProps): import("react").JSX.Element;
