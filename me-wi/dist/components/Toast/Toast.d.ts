import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Vertical position. */
    vertical?: 'top' | 'middle' | 'bottom';
    /** Horizontal position. */
    horizontal?: 'start' | 'center' | 'end';
    /** Open state. When false, renders nothing. */
    open?: boolean;
    /** Auto-dismiss delay in milliseconds. Set to 0 to disable. */
    duration?: number;
    /** Called when close is requested. */
    onClose?: () => void;
}
/** Toast container. Put `Alert` inside. */
export declare function Toast({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, vertical, horizontal, open, duration, onClose, children, ...rest }: ToastProps): import("react").JSX.Element | null;
