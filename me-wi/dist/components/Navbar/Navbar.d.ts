import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface NavbarProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Left slot. */
    start?: ReactNode;
    /** Center slot. */
    center?: ReactNode;
    /** Right slot. */
    end?: ReactNode;
    /** Sticky top. */
    sticky?: boolean;
    /** Responsive. `mobile` shows `start` + `end`. */
    responsive?: boolean;
}
/** Navbar. No glassmorphism. Responsive slots. */
export declare function Navbar({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, start, center, end, sticky, responsive, children, ...rest }: NavbarProps): import("react").JSX.Element;
