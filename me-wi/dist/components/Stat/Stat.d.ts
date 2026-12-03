import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
    /** Title. */
    title?: ReactNode;
    /** Value. */
    value?: ReactNode;
    /** Description. */
    description?: ReactNode;
    /** Figure. */
    figure?: ReactNode;
    /** Layout. */
    orientation?: 'horizontal' | 'vertical';
    children?: ReactNode;
}
/** Stat. */
export declare function Stat({ title, value, description, figure, orientation, size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, children, ...rest }: StatProps): import("react").JSX.Element;
