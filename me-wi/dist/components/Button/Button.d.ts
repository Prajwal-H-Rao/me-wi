import { ButtonHTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'size' | 'style' | 'className' | 'variant'>, BaseProps {
    children?: ReactNode;
    /** Block style. Width 100%. */
    block?: boolean;
    /** Square shape. */
    square?: boolean;
    /** Circle shape. */
    circle?: boolean;
    /** Wide shape. */
    wide?: boolean;
}
/** Button. Sizes `s/m/l`, custom sizes, colors, themes, shadow DOM. */
export declare function Button({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, block, square, circle, wide, children, type, ...rest }: ButtonProps): import("react").JSX.Element;
