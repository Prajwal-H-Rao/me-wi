import { ReactNode } from 'react';
import { BaseProps, Size } from '../../types';
export type TabsVariant = 'border' | 'lift' | 'box' | 'flat';
export interface TabItem {
    /** Value. */
    value: string;
    /** Label. */
    label: ReactNode;
    /** Panel content. */
    content?: ReactNode;
    /** Disabled. */
    disabled?: boolean;
}
export interface TabsProps extends Omit<BaseProps, 'variant'> {
    /** Tab items. */
    items: TabItem[];
    /** Active value. */
    value?: string;
    /** Change handler. */
    onChange?: (value: string) => void;
    /** daisyUI tabs style. */
    tabsVariant?: TabsVariant;
    /** Render a panel. */
    showPanel?: boolean;
    /** Mobile rendering. `bottom` renders a bottom-nav tab bar on mobile. */
    mobile?: 'tabs' | 'bottom';
    /** Desktop rendering. */
    desktop?: 'tabs' | 'hidden';
    /** Base style variant. */
    variant?: BaseProps['variant'];
    size?: Size;
}
/** Tabs. Responsive mobile + desktop variants. */
export declare function Tabs({ items, value, onChange, size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, tabsVariant, showPanel, mobile, desktop, }: TabsProps): import("react").JSX.Element;
