import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Orientation. */
    orientation?: 'horizontal' | 'vertical';
}
/** Group buttons. */
export declare function ButtonGroup({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, orientation, children, ...rest }: ButtonGroupProps): import("react").JSX.Element;
