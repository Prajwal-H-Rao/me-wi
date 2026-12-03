import { describe, expect, it } from 'vitest';
import { resolveStyles } from './styles';

describe('resolveStyles', () => {
  const cfg = { classPrefix: 'btn', colorVar: '--btn-color', contentVar: '--btn-fg' };

  it('applies size class', () => {
    expect(resolveStyles({ size: 'l' }, cfg).className).toContain('btn-lg');
  });
  it('applies color class', () => {
    expect(resolveStyles({ color: 'accent' }, cfg).className).toContain('btn-accent');
  });
  it('applies variant class', () => {
    expect(resolveStyles({ variant: 'outline' }, cfg).className).toContain('btn-outline');
  });
  it('custom size sets inline var', () => {
    const style = resolveStyles({ size: '3rem' }, cfg).style as Record<string, string>;
    expect(style['--size']).toBe('3rem');
  });
  it('foreground override', () => {
    const style = resolveStyles({ foreground: '#fff' }, cfg).style as Record<string, string>;
    expect(style['--btn-fg']).toBe('#fff');
  });
  it('merges className', () => {
    expect(resolveStyles({ className: 'x' }, cfg).className).toContain('x');
  });
});
