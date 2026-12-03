import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface ListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
}
/** List. */
export declare function List({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, children, ...rest }: ListProps): import("react").JSX.Element;
