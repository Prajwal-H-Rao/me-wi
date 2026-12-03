import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface DrawerProps extends BaseProps {
    /** Open state. */
    open?: boolean;
    /** Called when overlay or close button is used. */
    onClose?: () => void;
    /** Side content. */
    side?: ReactNode;
    /** Side. */
    sidePosition?: 'left' | 'right';
    /** Responsive. Keep open on large screens. */
    responsive?: boolean;
    children?: ReactNode;
}
/** Drawer. Controlled. No blur. Reliable close. */
export declare function Drawer({ size, color, foreground, background, borderColor, theme, shadow, className, style, open, onClose, side, sidePosition, responsive, children, }: DrawerProps): import("react").JSX.Element;
