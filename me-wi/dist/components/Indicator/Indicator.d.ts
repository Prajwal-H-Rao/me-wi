import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface IndicatorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Indicator content. */
    item: ReactNode;
    /** Position. */
    position?: 'top-start' | 'top-center' | 'top-end' | 'middle-start' | 'middle-center' | 'middle-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
    children?: ReactNode;
}
/** Indicator. No pulsing dot. */
export declare function Indicator({ item, position, size, color, theme, shadow, className, style, id, children, ...rest }: IndicatorProps): import("react").JSX.Element;
