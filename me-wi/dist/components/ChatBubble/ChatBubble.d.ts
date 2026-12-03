import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps, ColorToken } from '../../types';
export interface ChatBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
    /** Side. */
    side?: 'start' | 'end';
    /** Author. */
    author?: ReactNode;
    /** Avatar. */
    avatar?: ReactNode;
    /** Time. */
    time?: ReactNode;
    children?: ReactNode;
    /** Bubble color. */
    color?: ColorToken;
}
/** Chat bubble. */
export declare function ChatBubble({ side, author, avatar, time, size, color, theme, shadow, className, style, id, children, ...rest }: ChatBubbleProps): import("react").JSX.Element;
