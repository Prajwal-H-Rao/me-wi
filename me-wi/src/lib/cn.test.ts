import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('skips empty values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });
});
