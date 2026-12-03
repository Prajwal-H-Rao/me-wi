import type { CSSProperties, ReactNode } from 'react';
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
  size?: Size;
}

/** Table. */
export function Table<T>({
  columns,
  rows,
  zebra,
  pinHeader,
  caption,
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
            {rows.map((row, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key}>{col.render ? col.render(row, i) : String((row as Record<string, unknown>)[col.key] ?? '')}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MaybeShadow>
  );
}
