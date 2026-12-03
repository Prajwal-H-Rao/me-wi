import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface FooterProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Center content. */
    center?: boolean;
}
/** Footer. */
export declare function Footer({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, center, children, ...rest }: FooterProps): import("react").JSX.Element;
