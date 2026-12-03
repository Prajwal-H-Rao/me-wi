import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface AccordionItem {
    /** Title. */
    title: ReactNode;
    /** Content. */
    content: ReactNode;
    /** Open initially. */
    open?: boolean;
}
export interface AccordionProps extends Omit<BaseProps, 'variant'> {
    /** Items. */
    items: AccordionItem[];
    /** Only one open. */
    name?: string;
}
/** Accordion. */
export declare function Accordion({ items, name, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: AccordionProps): import("react").JSX.Element;
