import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
    children?: ReactNode;
    /** Add a border. Not combined with shadow. */
    bordered?: boolean;
    /** Add a shadow. Off by default. No hover lift. */
    shadowed?: boolean;
    /** Card title. */
    title?: ReactNode;
    /** Card actions. */
    actions?: ReactNode;
    /** Card image. */
    image?: ReactNode;
}
/** Card. No icon tiles. No hover lift. No glassmorphism. */
export declare function Card({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, bordered, shadowed, title, actions, image, children, ...rest }: CardProps): import("react").JSX.Element;
