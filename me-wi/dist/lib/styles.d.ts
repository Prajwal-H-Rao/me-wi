import { CSSProperties } from 'react';
import { BaseProps } from '../types';
export interface ComponentConfig {
    /** daisyUI class prefix for color + size, e.g. `btn`. */
    classPrefix: string;
    /** CSS var the component reads for color, e.g. `--btn-color`. */
    colorVar: string;
    /** CSS var for foreground, e.g. `--btn-fg`. */
    contentVar?: string;
    /** daisyUI size class prefix. Defaults to `classPrefix`. */
    sizePrefix?: string;
    /** Default size. */
    defaultSize?: 's' | 'm' | 'l';
}
export interface ResolvedStyles {
    className: string;
    style: CSSProperties;
}
/** Resolve size + color + overrides + variant into className + inline style. */
export declare function resolveStyles(props: BaseProps, config: ComponentConfig): ResolvedStyles;
