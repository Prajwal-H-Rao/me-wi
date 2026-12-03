import { ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface StepItem {
    /** Label. */
    label: ReactNode;
    /** Content. */
    content?: ReactNode;
    /** Done. */
    done?: boolean;
    /** Active. */
    active?: boolean;
}
export interface StepsProps extends Omit<BaseProps, 'variant'> {
    /** Steps. */
    items: StepItem[];
    /** Orientation. */
    orientation?: 'horizontal' | 'vertical';
}
/** Steps. Progress. */
export declare function Steps({ items, orientation, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: StepsProps): import("react").JSX.Element;
