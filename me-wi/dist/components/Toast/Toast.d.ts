import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Vertical position. */
    vertical?: 'top' | 'middle' | 'bottom';
    /** Horizontal position. */
    horizontal?: 'start' | 'center' | 'end';
}
/** Toast container. Put `Alert` inside. */
export declare function Toast({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, vertical, horizontal, children, ...rest }: ToastProps): import("react").JSX.Element;
