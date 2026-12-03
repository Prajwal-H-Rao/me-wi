import { ReactNode } from 'react';
import { BaseProps, Size } from '../../types';
export interface TableColumn<T> {
    /** Header. */
    header: ReactNode;
    /** Key. */
    key: string;
    /** Cell renderer. */
    render?: (row: T, index: number) => ReactNode;
}
export interface TableProps<T> extends Omit<BaseProps, 'variant' | 'children'> {
    /** Columns. */
    columns: Array<TableColumn<T>>;
    /** Rows. */
    rows: T[];
    /** Zebra striping. */
    zebra?: boolean;
    /** Pin header. */
    pinHeader?: boolean;
    /** Caption. */
    caption?: ReactNode;
    /** Enable pagination. */
    paginated?: boolean;
    /** Rows per page. Default 10. */
    pageSize?: number;
    /** Current page (1-based). Uncontrolled if omitted. */
    page?: number;
    /** Called on page change. */
    onPageChange?: (page: number) => void;
    size?: Size;
}
/** Table. Optional pagination. */
export declare function Table<T>({ columns, rows, zebra, pinHeader, caption, paginated, pageSize, page: pageProp, onPageChange, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: TableProps<T>): import("react").JSX.Element;
