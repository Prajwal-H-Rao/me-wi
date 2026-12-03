import { CSSProperties } from 'react';
import { ColorToken } from '../types';
export interface ResolvedColor {
    /** className addition, e.g. `btn-primary`. Empty when custom. */
    className: string;
    /** inline CSS vars for custom colors. */
    style: CSSProperties;
    /** `true` when color is a custom CSS color. */
    custom: boolean;
}
/**
 * Resolve a color prop for a component.
 * @param color token or CSS color.
 * @param classPrefix daisyUI prefix, e.g. `btn`, `badge`, `alert`.
 * @param colorVar CSS var the component reads, e.g. `--btn-color`.
 * @param contentVar CSS var for foreground, e.g. `--btn-fg`.
 */
export declare function resolveColor(color: ColorToken | undefined, classPrefix: string, colorVar: string, contentVar?: string): ResolvedColor;
/** Apply per-component color overrides. */
export declare function overrideStyle(base: BaseColorOverrides): CSSProperties;
export interface BaseColorOverrides {
    color?: string;
    foreground?: string;
    background?: string;
    borderColor?: string;
}
