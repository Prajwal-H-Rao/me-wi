import type { BaseProps } from '../../types';
import { Button } from '../Button';
import { MaybeShadow } from '../../shadow/MaybeShadow';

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
export function Pagination({
  page,
  total,
  onChange,
  siblings = 1,
  size = 's',
  color,
  theme,
  shadow,
  className,
  id,
}: PaginationProps) {
  const pages = pageNumbers(page, total, siblings);

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <nav id={id} data-theme={theme} aria-label="Pagination" className={className}>
        <div className="join">
          <Button size={size} color={color} variant="outline" disabled={page <= 1} onClick={() => onChange?.(page - 1)} aria-label="Previous">
            prev
          </Button>
          {pages.map((p, i) =>
            p === '...' ? (
              <Button key={`gap-${i}`} size={size} variant="ghost" disabled aria-hidden="true">
                ...
              </Button>
            ) : (
              <Button
                key={p}
                size={size}
                color={color}
                variant={p === page ? 'solid' : 'outline'}
                aria-current={p === page ? 'page' : undefined}
                onClick={() => onChange?.(p as number)}
              >
                {p}
              </Button>
            ),
          )}
          <Button size={size} color={color} variant="outline" disabled={page >= total} onClick={() => onChange?.(page + 1)} aria-label="Next">
            next
          </Button>
        </div>
      </nav>
    </MaybeShadow>
  );
}

function pageNumbers(page: number, total: number, siblings: number): Array<number | '...'> {
  const out: Array<number | '...'> = [];
  const start = Math.max(1, page - siblings);
  const end = Math.min(total, page + siblings);
  if (start > 1) out.push(1);
  if (start > 2) out.push('...');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push('...');
  if (end < total) out.push(total);
  return out;
}
