import type { ChangeEvent } from 'react';
import type { BaseProps, ThemeName } from '../../types';
import { Toggle } from '../Toggle';

export interface ThemeControllerProps extends Omit<BaseProps, 'theme'> {
  /** Current theme. */
  theme: ThemeName;
  /** Theme when off. */
  offTheme?: ThemeName;
  /** Theme when on. */
  onTheme?: ThemeName;
  /** Change handler. */
  onChange?: (theme: ThemeName) => void;
  /** Label. */
  label?: string;
}

/** Theme controller. Toggle between two themes. */
export function ThemeController({
  theme,
  offTheme = 'me-wi-light',
  onTheme = 'me-wi-dark',
  onChange,
  label,
  size,
  color,
  foreground,
  background,
  borderColor,
  variant,
  className,
  style,
  id,
}: ThemeControllerProps) {
  const active = theme === onTheme;
  return (
    <Toggle
      id={id}
      size={size}
      color={color}
      foreground={foreground}
      background={background}
      borderColor={borderColor}
      theme={theme}
      variant={variant}
      className={className}
      style={style}
      label={label}
      checked={active}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange?.(e.target.checked ? onTheme : offTheme)}
      aria-label={label ?? 'Toggle theme'}
    />
  );
}
