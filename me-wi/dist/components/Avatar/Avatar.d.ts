import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface AvatarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Image src. */
    src?: string;
    /** Alt text. */
    alt?: string;
    /** Initials or fallback. */
    children?: ReactNode;
    /** Shape. */
    shape?: 'circle' | 'square';
    /** Online status. Not a pulsing dot. */
    status?: 'online' | 'offline';
    /** Ring. */
    ring?: boolean;
}
/** Avatar. Sizes `s/m/l`, custom. */
export declare function Avatar({ src, alt, size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, shape, status, ring, children, ...rest }: AvatarProps): import("react").JSX.Element;
