import { ReactNode } from 'react';
import { BaseProps, Size } from '../../types';
export interface BottomNavItem {
    /** Value. */
    value: string;
    /** Label. */
    label?: ReactNode;
    /** Icon. */
    icon?: ReactNode;
    /** Disabled. */
    disabled?: boolean;
}
export interface BottomNavProps extends Omit<BaseProps, 'variant'> {
    /** Items. */
    items: BottomNavItem[];
    /** Active value. */
    value?: string;
    /** Change handler. */
    onChange?: (value: string) => void;
    /** Show on mobile only. */
    mobileOnly?: boolean;
    size?: Size;
}
/** Bottom navigation. Mobile tabs. */
export declare function BottomNav({ items, value, onChange, size, color, foreground, background, borderColor, theme, shadow, className, style, id, mobileOnly, }: BottomNavProps): import("react").JSX.Element;
