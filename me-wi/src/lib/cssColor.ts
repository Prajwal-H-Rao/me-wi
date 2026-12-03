/** Map a color token to a CSS var. Custom CSS colors pass through. */
const KNOWN = new Set([
  'primary',
  'secondary',
  'accent',
  'tertiary',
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

export function tokenToVar(color: string | undefined): string | undefined {
  if (!color) return undefined;
  if (KNOWN.has(color)) return `var(--color-${color})`;
  return color;
}
