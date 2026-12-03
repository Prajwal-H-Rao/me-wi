import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface DropdownProps extends Omit<BaseProps, 'variant'> {
    /** Trigger. */
    trigger: ReactNode;
    /** Content. */
    children?: ReactNode;
    /** Open state. Uncontrolled if omitted. */
    open?: boolean;
    /** Position. */
    position?: 'top' | 'bottom' | 'left' | 'right';
    /** Align. */
    align?: 'start' | 'end';
    /** Open on hover. */
    hover?: boolean;
}
/** Dropdown. */
export declare function Dropdown({ trigger, children, open, position, align, hover, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: DropdownProps): import("react").JSX.Element;
