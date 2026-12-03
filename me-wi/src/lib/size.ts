import type { CSSProperties } from 'react';
import type { Size } from '../types';

/** Built-in size name to daisyUI suffix. */
const SIZE_SUFFIX: Record<string, string> = { s: 'sm', m: 'md', l: 'lg' };

export interface ResolvedSize {
  /** daisyUI size class suffix, e.g. `sm`. Empty for custom sizes. */
  suffix: string;
  /** `true` when size is a custom value. */
  custom: boolean;
  /** Inline CSS vars for custom sizes. */
  style: CSSProperties;
}

/** Normalize a custom size to a CSS length. Numbers become px. */
function toLength(size: Size): string {
  return typeof size === 'number' ? `${size}px` : size;
}

/**
 * Resolve a size prop.
 * Built-in `s/m/l` map to `sm/md/lg`. Custom values set `--me-wi-size` plus
 * daisyUI size vars. Extra vars are harmless on components that ignore them.
 */
export function resolveSize(size: Size | undefined, fallback: 's' | 'm' | 'l' = 'm'): ResolvedSize {
  const value = size ?? fallback;
  const suffix = SIZE_SUFFIX[value as string];
  if (suffix) return { suffix, custom: false, style: {} };
  const length = toLength(value);
  return {
    suffix: '',
    custom: true,
    style: {
      '--me-wi-size': length,
      '--size': length,
      '--badge-size': length,
      '--fontsize': `calc(${length} * 0.5)`,
    } as CSSProperties,
  };
}

/** Build a daisyUI class like `btn-sm`. */
export function sizeClass(prefix: string, size: Size | undefined, fallback: 's' | 'm' | 'l' = 'm'): string {
  const resolved = resolveSize(size, fallback);
  return resolved.suffix ? `${prefix}-${resolved.suffix}` : '';
}
