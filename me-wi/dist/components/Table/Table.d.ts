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
    size?: Size;
}
/** Table. */
export declare function Table<T>({ columns, rows, zebra, pinHeader, caption, size, color, foreground, background, borderColor, theme, shadow, className, style, id, }: TableProps<T>): import("react").JSX.Element;
