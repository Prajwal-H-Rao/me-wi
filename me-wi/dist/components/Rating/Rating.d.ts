import { BaseProps } from '../../types';
export type RatingMask = 'star' | 'star-2' | 'heart' | 'circle' | 'square' | 'diamond';
export interface RatingProps extends Omit<BaseProps, 'variant'> {
    /** Value. 0 means empty. */
    value?: number;
    /** Max stars. */
    max?: number;
    /** Change handler. */
    onChange?: (value: number) => void;
    /** Half steps. */
    half?: boolean;
    /** Mask shape. */
    mask?: RatingMask;
    /** Read only. No changes. */
    readOnly?: boolean;
    /** Allow clearing back to 0. */
    clearable?: boolean;
}
/** Rating. Accessible radio group. Refined masks. */
export declare function Rating({ value, max, onChange, half, mask, readOnly, clearable, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: RatingProps): import("react").JSX.Element;
