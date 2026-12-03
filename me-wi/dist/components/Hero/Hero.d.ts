import { HTMLAttributes, ReactNode } from 'react';
import { BaseProps } from '../../types';
export interface HeroProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className' | 'title'>, BaseProps {
    children?: ReactNode;
    /** Title. */
    title?: ReactNode;
    /** Subtitle. */
    subtitle?: ReactNode;
    /** Actions. */
    actions?: ReactNode;
    /** Alignment. Default start, not forced center. */
    align?: 'start' | 'center' | 'end';
    /** Background. Any CSS. No gradient blobs. */
    heroBackground?: string;
}
/** Hero layout. No gradient headline. No pulsing dot. No stat counters. */
export declare function Hero({ size, color, foreground, background, borderColor, theme, shadow, variant, className, style, id, title, subtitle, actions, align, heroBackground, children, ...rest }: HeroProps): import("react").JSX.Element;
