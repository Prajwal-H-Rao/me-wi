import { BaseProps } from '../../types';
export interface RatingProps extends Omit<BaseProps, 'variant'> {
    /** Value. */
    value?: number;
    /** Max stars. */
    max?: number;
    /** Change handler. */
    onChange?: (value: number) => void;
    /** Half steps. */
    half?: boolean;
    /** Mask shape. */
    mask?: 'star' | 'star-2' | 'heart' | 'circle' | 'square' | 'diamond';
    /** Read only. */
    readOnly?: boolean;
}
/** Rating. */
export declare function Rating({ value, max, onChange, half, mask, readOnly, size, color, theme, shadow, className, id, }: RatingProps): import("react").JSX.Element;
