import { HTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface LoadingProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Style. */
    kind?: 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';
}
/** Loading. */
export declare function Loading({ size, color, foreground, theme, shadow, className, style, id, kind, ...rest }: LoadingProps): import("react").JSX.Element;
