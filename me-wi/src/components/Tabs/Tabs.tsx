import type { CSSProperties, ReactNode } from 'react';
import type { BaseProps, Size } from '../../types';
import { cn } from '../../lib/cn';
import { sizeClass } from '../../lib/size';
import { MaybeShadow } from '../../shadow/MaybeShadow';

export type TabsVariant = 'border' | 'lift' | 'box' | 'flat';

export interface TabItem {
  /** Value. */
  value: string;
  /** Label. */
  label: ReactNode;
  /** Panel content. */
  content?: ReactNode;
  /** Disabled. */
  disabled?: boolean;
}

export interface TabsProps extends Omit<BaseProps, 'variant'> {
  /** Tab items. */
  items: TabItem[];
  /** Active value. */
  value?: string;
  /** Change handler. */
  onChange?: (value: string) => void;
  /** daisyUI tabs style. */
  tabsVariant?: TabsVariant;
  /** Render a panel. */
  showPanel?: boolean;
  /** Mobile rendering. `bottom` renders a bottom-nav tab bar on mobile. */
  mobile?: 'tabs' | 'bottom';
  /** Desktop rendering. */
  desktop?: 'tabs' | 'hidden';
  /** Base style variant. */
  variant?: BaseProps['variant'];
  size?: Size;
}

/** Tabs. Responsive mobile + desktop variants. */
export function Tabs({
  items,
  value,
  onChange,
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  shadow,
  variant,
  className,
  style,
  id,
  tabsVariant = 'border',
  showPanel = true,
  mobile = 'tabs',
  desktop = 'tabs',
}: TabsProps) {
  void variant;
  const active = value ?? items[0]?.value;
  const activeItem = items.find((item) => item.value === active);
  const baseStyle = { color: foreground, background, borderColor, '--me-wi-color': color, ...style } as CSSProperties;

  const tabBar = (
    <div role="tablist" className={cn('tabs', sizeClass('tabs', size), `tabs-${tabsVariant}`, 'me-wi-tabs-bar')}>
      {items.map((item) => (
        <button
          key={item.value}
          role="tab"
          type="button"
          aria-selected={item.value === active}
          disabled={item.disabled}
          className={cn('tab', item.value === active && 'tab-active')}
          onClick={() => onChange?.(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  const bottomNav = (
    <nav className={cn('dock', 'me-wi-tabs-bottom-nav')} aria-label="Tabs">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          className={cn(item.value === active && 'active')}
          disabled={item.disabled}
          aria-current={item.value === active ? 'page' : undefined}
          onClick={() => onChange?.(item.value)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );

  return (
    <MaybeShadow shadow={shadow} theme={theme}>
      <div
        id={id}
        data-theme={theme}
        className={cn('me-wi-tabs', className, `me-wi-tabs-mobile-${mobile}`, `me-wi-tabs-desktop-${desktop}`)}
        style={baseStyle}
      >
        {tabBar}
        {mobile === 'bottom' ? bottomNav : null}
        {showPanel && activeItem?.content ? <div role="tabpanel" className="me-wi-tab-panel">{activeItem.content}</div> : null}
      </div>
    </MaybeShadow>
  );
}
