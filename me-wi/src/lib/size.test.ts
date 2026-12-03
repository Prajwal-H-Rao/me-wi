import { describe, expect, it } from 'vitest';
import { resolveSize, sizeClass } from './size';

describe('resolveSize', () => {
  it('maps s to sm', () => {
    expect(resolveSize('s').suffix).toBe('sm');
  });
  it('maps m to md', () => {
    expect(resolveSize('m').suffix).toBe('md');
  });
  it('maps l to lg', () => {
    expect(resolveSize('l').suffix).toBe('lg');
  });
  it('defaults to m', () => {
    expect(resolveSize(undefined).suffix).toBe('md');
  });
  it('custom string size', () => {
    const r = resolveSize('2rem');
    expect(r.custom).toBe(true);
    expect(r.suffix).toBe('');
    expect((r.style as Record<string, string>)['--size']).toBe('2rem');
  });
  it('custom number size becomes px', () => {
    const r = resolveSize(24);
    expect((r.style as Record<string, string>)['--size']).toBe('24px');
  });
});

describe('sizeClass', () => {
  it('builds daisyUI class', () => {
    expect(sizeClass('btn', 'l')).toBe('btn-lg');
  });
  it('empty for custom', () => {
    expect(sizeClass('btn', '99px')).toBe('');
  });
});
