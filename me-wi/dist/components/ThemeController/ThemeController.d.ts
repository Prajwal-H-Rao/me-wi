import { BaseProps, ThemeName } from '../../types';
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
export declare function ThemeController({ theme, offTheme, onTheme, onChange, label, size, color, foreground, background, borderColor, variant, className, style, id, }: ThemeControllerProps): import("react").JSX.Element;
