import { AnchorHTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color' | 'size' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Hover behavior. */
    hover?: boolean;
}
/** Link. No gradient. */
export declare function Link({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, hover, children, ...rest }: LinkProps): import("react").JSX.Element;
