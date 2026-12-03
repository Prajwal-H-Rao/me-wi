import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface DrawerProps extends BaseProps {
    /** Open state. */
    open?: boolean;
    /** Called when overlay is clicked. */
    onClose?: () => void;
    /** Side content. */
    side?: ReactNode;
    /** Side. */
    sidePosition?: 'left' | 'right';
    /** Responsive. Keep open on large screens. */
    responsive?: boolean;
    children?: ReactNode;
    id?: string;
}
/** Drawer. Controlled. No blur. */
export declare function Drawer({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, open, onClose, side, sidePosition, responsive, children, }: DrawerProps): import("react").JSX.Element;
