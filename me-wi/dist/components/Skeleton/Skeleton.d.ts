import { HTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Width. */
    width?: string;
    /** Height. */
    height?: string;
    /** Circle. */
    circle?: boolean;
}
/** Skeleton. */
export declare function Skeleton({ size, color, background, theme, shadow, className, style, id, width, height, circle, ...rest }: SkeletonProps): import("react").JSX.Element;
