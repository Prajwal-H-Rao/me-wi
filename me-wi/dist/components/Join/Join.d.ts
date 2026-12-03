import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface JoinProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    orientation?: 'horizontal' | 'vertical';
}
/** Join. Group inputs and buttons. */
export declare function Join({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, orientation, children, ...rest }: JoinProps): import("react").JSX.Element;
