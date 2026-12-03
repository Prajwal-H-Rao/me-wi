import { BaseProps } from '../../types';
export interface PaginationProps extends Omit<BaseProps, 'variant'> {
    /** Current page (1-based). */
    page: number;
    /** Total pages. */
    total: number;
    /** Change handler. */
    onChange?: (page: number) => void;
    /** Sibling count. */
    siblings?: number;
}
/** Pagination. */
export declare function Pagination({ page, total, onChange, siblings, size, color, theme, shadow, className, id, }: PaginationProps): import("react").JSX.Element;
