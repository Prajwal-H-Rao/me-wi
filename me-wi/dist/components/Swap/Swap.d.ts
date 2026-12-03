import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface SwapProps extends Omit<BaseProps, 'variant'> {
    /** On state. */
    on: ReactNode;
    /** Off state. */
    off: ReactNode;
    /** Active. */
    active?: boolean;
    /** Change handler. */
    onChange?: (active: boolean) => void;
    /** Animation. No hover scaling. */
    animation?: 'rotate' | 'flip' | 'none';
}
/** Swap two states. */
export declare function Swap({ on, off, active, onChange, animation, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: SwapProps): import("react").JSX.Element;
