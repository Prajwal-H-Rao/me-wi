import { ReactNode, SelectHTMLAttributes } from 'react';
import { BaseProps } from '../../types';
export interface SelectOption {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'color' | 'size' | 'style' | 'className'>, BaseProps {
    /** Options. */
    options?: SelectOption[];
    children?: ReactNode;
}
/** Select. */
export declare function Select({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, options, children, ...rest }: SelectProps): import("react").JSX.Element;
