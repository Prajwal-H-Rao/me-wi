import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'content'>, BaseProps {
    /** Tooltip text. */
    content: ReactNode;
    /** Position. */
    position?: 'top' | 'bottom' | 'left' | 'right';
    /** Force open. */
    open?: boolean;
    children?: ReactNode;
}
/** Tooltip. */
export declare function Tooltip({ content, position, open, size, color, theme, shadow, className, style, id, children, ...rest }: TooltipProps): import("react").JSX.Element;
