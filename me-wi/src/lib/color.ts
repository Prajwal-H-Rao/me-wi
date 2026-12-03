import type { CSSProperties } from 'react';
import type { ColorToken } from '../types';

/** daisyUI color tokens that have matching `*-<token>` classes. */
const KNOWN_TOKENS = new Set([
  'primary',
  'secondary',
  'accent',
  'neutral',
  'info',
  'success',
  'warning',
  'error',
  'base-100',
  'base-200',
  'base-300',
  'base-content',
]);

/** Tokens we add on top of daisyUI. */
const EXTRA_TOKENS = new Set(['tertiary']);

export interface ResolvedColor {
  /** className addition, e.g. `btn-primary`. Empty when custom. */
  className: string;
  /** inline CSS vars for custom colors. */
  style: CSSProperties;
  /** `true` when color is a custom CSS color. */
  custom: boolean;
}

/**
 * Resolve a color prop for a component.
 * @param color token or CSS color.
 * @param classPrefix daisyUI prefix, e.g. `btn`, `badge`, `alert`.
 * @param colorVar CSS var the component reads, e.g. `--btn-color`.
 * @param contentVar CSS var for foreground, e.g. `--btn-fg`.
 */
export function resolveColor(
  color: ColorToken | undefined,
  classPrefix: string,
  colorVar: string,
  contentVar?: string,
): ResolvedColor {
  if (!color) return { className: '', style: {}, custom: false };

  if (KNOWN_TOKENS.has(color)) {
    // Set component CSS vars. Do not rely only on tree-shaken `*-<token>`.
    const tokenVar = `--color-${color}`;
    const style: Record<string, string> = { [colorVar]: `var(${tokenVar})`, '--me-wi-color': `var(${tokenVar})` };
    if (contentVar && !color.startsWith('base')) style[contentVar] = `var(${tokenVar}-content)`;
    return { className: `${classPrefix}-${color}`, style: style as CSSProperties, custom: false };
  }

  // `tertiary` has no daisyUI class. We ship our own CSS. Also set vars.
  if (EXTRA_TOKENS.has(color)) {
    const style: Record<string, string> = { [colorVar]: `var(--color-${color})` };
    if (contentVar) style[contentVar] = `var(--color-${color}-content)`;
    return { className: `${classPrefix}-${color}`, style: style as CSSProperties, custom: false };
  }

  // Custom CSS color.
  const style: Record<string, string> = { [colorVar]: color, '--me-wi-color': color };
  if (contentVar) style[contentVar] = 'var(--me-wi-foreground, inherit)';
  return { className: '', style: style as CSSProperties, custom: true };
}

/** Apply per-component color overrides. */
export function overrideStyle(
  base: BaseColorOverrides,
): CSSProperties {
  const style: Record<string, string> = {};
  if (base.color) style['--me-wi-color'] = base.color;
  if (base.foreground) style['--me-wi-foreground'] = base.foreground;
  if (base.background) style['--me-wi-background'] = base.background;
  if (base.borderColor) style['--me-wi-border-color'] = base.borderColor;
  return style as CSSProperties;
}

export interface BaseColorOverrides {
  color?: string;
  foreground?: string;
  background?: string;
  borderColor?: string;
}
