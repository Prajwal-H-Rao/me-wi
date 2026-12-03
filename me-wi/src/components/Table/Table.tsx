import { useState, type CSSProperties, type ReactNode } from 'react';
import type { BaseProps, Size } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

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
export function Table<T>({
  columns,
  rows,
  zebra,
  pinHeader,
  caption,
  paginated,
  pageSize = 10,
  page: pageProp,
  onPageChange,
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  className,
  style,
  id,
}: TableProps<T>) {
  const [internalPage, setInternalPage] = useState(1);
  const page = pageProp ?? internalPage;
  const totalPages = paginated ? Math.max(1, Math.ceil(rows.length / pageSize)) : 1;
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const visibleRows = paginated ? rows.slice((currentPage - 1) * pageSize, currentPage * pageSize) : rows;

  function goTo(next: number) {
    const clamped = Math.min(Math.max(1, next), totalPages);
    if (pageProp == null) setInternalPage(clamped);
    onPageChange?.(clamped);
  }

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div data-theme={theme} className={cn('overflow-x-auto', className)} style={{ color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties}>
        <table id={id} className={cn('table', sizeClass('table', size), zebra && 'table-zebra', pinHeader && 'table-pin-rows')}>
          {caption ? <caption>{caption}</caption> : null}
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, i) => (
              <tr key={(currentPage - 1) * pageSize + i}>
                {columns.map((col) => (
                  <td key={col.key}>{col.render ? col.render(row, (currentPage - 1) * pageSize + i) : String((row as Record<string, unknown>)[col.key] ?? '')}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {paginated ? (
          <div className="me-wi-table-pagination" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 0', justifyContent: 'flex-end' }}>
            <span className="me-wi-table-page-info">Page {currentPage} of {totalPages}</span>
            <button type="button" className="btn btn-sm" disabled={currentPage <= 1} onClick={() => goTo(currentPage - 1)} aria-label="Previous page">prev</button>
            <button type="button" className="btn btn-sm" disabled={currentPage >= totalPages} onClick={() => goTo(currentPage + 1)} aria-label="Next page">next</button>
          </div>
        ) : null}
      </div>
    </MaybeShadow>
  );
}
