import { FieldsetHTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface FieldsetProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Legend. */
    legend?: ReactNode;
    children?: ReactNode;
}
/** Fieldset. */
export declare function Fieldset({ legend, size, color, theme, shadow, className, style, id, children, ...rest }: FieldsetProps): import("react").JSX.Element;
