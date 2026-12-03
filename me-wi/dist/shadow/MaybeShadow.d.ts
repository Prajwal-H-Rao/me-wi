import { ReactNode } from 'react';
import { ThemeName } from '../types';
export interface MaybeShadowProps {
    /** `true` renders inside a shadow root. */
    shadow?: boolean;
    /** Theme. Applied inside shadow root when `shadow` is `true`. */
    theme?: ThemeName;
    children: ReactNode;
    className?: string;
    /** Extra CSS injected inside the shadow root. */
    extraCss?: string;
}
/** Wrap children in a shadow root when `shadow` is `true`. */
export declare function MaybeShadow({ shadow, theme, children, className, extraCss }: MaybeShadowProps): import("react").JSX.Element;
