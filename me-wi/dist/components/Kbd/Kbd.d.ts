import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface KbdProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
}
/** Keyboard key. */
export declare function Kbd({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, children, ...rest }: KbdProps): import("react").JSX.Element;
