import { describe, expect, it } from 'vitest';
import { resolveColor } from './color';

describe('resolveColor', () => {
  it('empty when no color', () => {
    expect(resolveColor(undefined, 'btn', '--btn-color').className).toBe('');
  });
  it('known token to class', () => {
    expect(resolveColor('primary', 'btn', '--btn-color').className).toBe('btn-primary');
  });
  it('tertiary token', () => {
    const r = resolveColor('tertiary', 'btn', '--btn-color', '--btn-fg');
    expect(r.className).toBe('btn-tertiary');
    expect((r.style as Record<string, string>)['--btn-color']).toBe('var(--color-tertiary)');
  });
  it('custom CSS color sets var', () => {
    const r = resolveColor('#0a0a0a', 'btn', '--btn-color', '--btn-fg');
    expect(r.custom).toBe(true);
    expect((r.style as Record<string, string>)['--btn-color']).toBe('#0a0a0a');
  });
});
