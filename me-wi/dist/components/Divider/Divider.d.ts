import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface DividerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Orientation. */
    orientation?: 'horizontal' | 'vertical';
    /** Where the label sits. */
    placement?: 'start' | 'end';
}
/** Divider. */
export declare function Divider({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, orientation, placement, children, ...rest }: DividerProps): import("react").JSX.Element;
