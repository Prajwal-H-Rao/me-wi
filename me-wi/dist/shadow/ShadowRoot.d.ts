import { ReactNode } from 'react';
import { ThemeName } from '../types';
export interface ShadowRootProps {
    children: ReactNode;
    /** Theme applied inside the shadow root. Independent of parent. */
    theme?: ThemeName;
    /** Extra CSS injected inside the shadow root. */
    extraCss?: string;
    /** Class on the inner wrapper. */
    className?: string;
}
/**
 * Render children inside a shadow root.
 * Inject compiled library CSS. Set `data-theme` inside. Parent theme does not leak.
 */
export declare function ShadowRoot({ children, theme, extraCss, className }: ShadowRootProps): import("react").JSX.Element;
