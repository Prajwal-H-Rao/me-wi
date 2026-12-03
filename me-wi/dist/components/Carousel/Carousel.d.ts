import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
/** Carousel item. scroll-snap. */
export declare function CarouselItem({ className, children, ...rest }: CarouselItemProps): import("react").JSX.Element;
export interface CarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    children?: ReactNode;
    /** Snap. */
    snap?: 'start' | 'center' | 'end';
    /** Vertical. */
    vertical?: boolean;
}
/** Carousel. No auto motion. */
export declare function Carousel({ snap, vertical, size, color, foreground, background, borderColor, theme, shadow, className, style, id, children, ...rest }: CarouselProps): import("react").JSX.Element;
