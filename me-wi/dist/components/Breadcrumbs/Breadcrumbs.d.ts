import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface BreadcrumbItem {
    /** Label. */
    label: ReactNode;
    /** Href. */
    href?: string;
    /** Current. */
    current?: boolean;
}
export interface BreadcrumbsProps extends Omit<BaseProps, 'variant'> {
    /** Items. */
    items: BreadcrumbItem[];
    /** Separator. */
    separator?: ReactNode;
}
/** Breadcrumbs. */
export declare function Breadcrumbs({ items, separator, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: BreadcrumbsProps): import("react").JSX.Element;
