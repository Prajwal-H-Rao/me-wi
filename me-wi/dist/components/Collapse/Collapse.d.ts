import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface CollapseProps extends Omit<BaseProps, 'variant'> {
    /** Title. */
    title: ReactNode;
    /** Content. */
    children?: ReactNode;
    /** Open. */
    open?: boolean;
    /** Arrow. */
    arrow?: boolean;
}
/** Collapse. */
export declare function Collapse({ title, children, open, arrow, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: CollapseProps): import("react").JSX.Element;
