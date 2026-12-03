import type { CSSProperties } from 'react';
import type { BaseProps } from '../types';
import { cn } from './cn';
import { overrideStyle, resolveColor } from './color';
import { resolveSize, sizeClass } from './size';

export interface ComponentConfig {
  /** daisyUI class prefix for color + size, e.g. `btn`. */
  classPrefix: string;
  /** CSS var the component reads for color, e.g. `--btn-color`. */
  colorVar: string;
  /** CSS var for foreground, e.g. `--btn-fg`. */
  contentVar?: string;
  /** daisyUI size class prefix. Defaults to `classPrefix`. */
  sizePrefix?: string;
  /** Default size. */
  defaultSize?: 's' | 'm' | 'l';
}

export interface ResolvedStyles {
  className: string;
  style: CSSProperties;
}

/** Resolve size + color + overrides + variant into className + inline style. */
export function resolveStyles(props: BaseProps, config: ComponentConfig): ResolvedStyles {
  const { size, color, foreground, background, borderColor, style, className, variant } = props;
  const prefix = config.classPrefix;
  const sizePrefix = config.sizePrefix ?? prefix;
  const defaultSize = config.defaultSize ?? 'm';

  const sized = resolveSize(size, defaultSize);
  const sizeCls = sizeClass(sizePrefix, size, defaultSize);
  const colored = resolveColor(color, prefix, config.colorVar, config.contentVar);

  const variantCls = variantClass(prefix, variant);

  const mergedStyle: CSSProperties = {
    ...sized.style,
    ...colored.style,
    ...overrideStyle({ foreground, background, borderColor }),
    ...applyOverrides(prefix, { foreground, background, borderColor }),
    ...style,
  };

  return {
    className: cn(sizeCls, colored.className, variantCls, className),
    style: mergedStyle,
  };
}

/** Variant to daisyUI class. */
function variantClass(prefix: string, variant: BaseProps['variant']): string {
  switch (variant) {
    case 'outline':
      return `${prefix}-outline`;
    case 'dash':
      return `${prefix}-dash`;
    case 'ghost':
      return `${prefix}-ghost`;
    case 'soft':
      return `${prefix}-soft`;
    case 'link':
      return `${prefix}-link`;
    case 'flat':
      return `${prefix}-flat`;
    default:
      return '';
  }
}

/** Map per-component overrides to component CSS vars. */
function applyOverrides(
  prefix: string,
  o: { foreground?: string; background?: string; borderColor?: string },
): CSSProperties {
  const style: Record<string, string> = {};
  if (o.foreground) {
    style['--me-wi-foreground'] = o.foreground;
    if (prefix === 'btn') style['--btn-fg'] = o.foreground;
    if (prefix === 'badge') style['--badge-fg'] = o.foreground;
  }
  if (o.background) {
    style['--me-wi-background'] = o.background;
    if (prefix === 'btn') style['--btn-bg'] = o.background;
    if (prefix === 'badge') style['--badge-bg'] = o.background;
  }
  if (o.borderColor) {
    style['--me-wi-border-color'] = o.borderColor;
    if (prefix === 'btn') style['--btn-border'] = o.borderColor;
  }
  return style as CSSProperties;
}
