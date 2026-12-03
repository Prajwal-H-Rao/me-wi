import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface MenuProps extends Omit<HTMLAttributes<HTMLUListElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
    children?: ReactNode;
    /** Layout. */
    orientation?: 'vertical' | 'horizontal';
    /** Responsive. `mobile` uses a passed `mobileOrientation`. */
    mobileOrientation?: 'vertical' | 'horizontal';
    /** Title. */
    title?: ReactNode;
}
/** Menu list. */
export declare function Menu({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, orientation, mobileOrientation, title, children, ...rest }: MenuProps): import("react").JSX.Element;
export interface MenuItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Active state. */
    active?: boolean;
    /** Disabled. */
    disabled?: boolean;
}
/** Menu item. */
export declare function MenuItem({ active, disabled, size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, children, ...rest }: MenuItemProps): import("react").JSX.Element;
