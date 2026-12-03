import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Removable. Renders a remove button. */
    onRemove?: () => void;
}
/** Tag. */
export declare function Tag({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, onRemove, children, ...rest }: TagProps): import("react").JSX.Element;
