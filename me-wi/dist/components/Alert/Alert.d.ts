import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** ARIA role. */
    role?: string;
}
/** Alert. Colors, sizes, themes, shadow DOM. */
export declare function Alert({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, role, children, ...rest }: AlertProps): import("react").JSX.Element;
