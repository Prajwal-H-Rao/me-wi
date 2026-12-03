import { CSSProperties } from 'react';
import { Size } from '../types';
export interface ResolvedSize {
    /** daisyUI size class suffix, e.g. `sm`. Empty for custom sizes. */
    suffix: string;
    /** `true` when size is a custom value. */
    custom: boolean;
    /** Inline CSS vars for custom sizes. */
    style: CSSProperties;
}
/**
 * Resolve a size prop.
 * Built-in `s/m/l` map to `sm/md/lg`. Custom values set `--me-wi-size` plus
 * daisyUI size vars. Extra vars are harmless on components that ignore them.
 */
export declare function resolveSize(size: Size | undefined, fallback?: 's' | 'm' | 'l'): ResolvedSize;
/** Build a daisyUI class like `btn-sm`. */
export declare function sizeClass(prefix: string, size: Size | undefined, fallback?: 's' | 'm' | 'l'): string;
