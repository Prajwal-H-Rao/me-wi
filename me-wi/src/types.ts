import type { CSSProperties, ReactNode } from 'react';

/** Size. `s`, `m`, `l` are built in. Any other string or number is a custom size. */
export type Size = 's' | 'm' | 'l' | (string & {}) | number;

/** daisyUI color tokens plus `tertiary`. Any CSS color string is allowed. */
export type ColorToken =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'tertiary'
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'base-100'
  | 'base-200'
  | 'base-300'
  | 'base-content'
  | (string & {});

/** Component style variants. These are extra. They do not require banned styles. */
export type Variant =
  | 'solid'
  | 'outline'
  | 'dash'
  | 'ghost'
  | 'soft'
  | 'link'
  | 'flat';

/** Theme name. Built-ins: `me-wi-light`, `me-wi-dark`, `me-wi-flat`. */
export type ThemeName =
  | 'me-wi-light'
  | 'me-wi-dark'
  | 'me-wi-flat'
  | (string & {});

/** Props shared by every component. */
export interface BaseProps {
  /** Size. `s`, `m`, `l`, or a custom value (any CSS length, number = px). */
  size?: Size;
  /** Color. Token name or any CSS color. */
  color?: ColorToken;
  /** Foreground color override. */
  foreground?: string;
  /** Background color override. */
  background?: string;
  /** Border color override. */
  borderColor?: string;
  /** Theme name. Sets `data-theme` on this component. */
  theme?: ThemeName;
  /** Render inside a shadow root. Styles are injected. Theme is independent. */
  shadow?: boolean;
  /** Style variant. */
  variant?: Variant;
  /** Extra class names. */
  className?: string;
  /** Inline styles. */
  style?: CSSProperties;
  /** `id` attribute. */
  id?: string;
}

/** Props for components that wrap children. */
export interface ContainerProps extends BaseProps {
  children?: ReactNode;
}
