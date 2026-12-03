import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
}
/** Avatar group. */
export declare function AvatarGroup({ size, color, theme, shadow, className, style, id, children, ...rest }: AvatarGroupProps): import("react").JSX.Element;
