import type { ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';
import { MaybeShadow } from '../../shadow/MaybeShadow';
import { resolveStyles } from '../../lib/styles';

export interface AccordionItem {
  /** Title. */
  title: ReactNode;
  /** Content. */
  content: ReactNode;
  /** Open initially. */
  open?: boolean;
}

export interface AccordionProps extends Omit<BaseProps, 'variant'> {
  /** Items. */
  items: AccordionItem[];
  /** Only one open. */
  name?: string;
}

/** Accordion. */
export function Accordion({
  items,
  name = 'me-wi-accordion',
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
}: AccordionProps) {
  const resolved = resolveStyles({ size, color, foreground, background, borderColor, variant: undefined, className: undefined, style }, { classPrefix: 'accordion', colorVar: '--me-wi-color' });
  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div id={id} data-theme={theme} className={cn('me-wi-accordion', resolved.className, className)} style={resolved.style}>
        {items.map((item, i) => (
          <details key={i} className="collapse collapse-arrow join-item" open={item.open} name={name}>
            <summary className="collapse-title">{item.title}</summary>
            <div className="collapse-content">{item.content}</div>
          </details>
        ))}
      </div>
    </MaybeShadow>
  );
}
