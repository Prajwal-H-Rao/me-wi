import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { Drawer } from './Drawer';

afterEach(() => {
  vi.useRealTimers();
});

describe('Drawer', () => {
  it('keeps the side mounted while closing and cancels the exit when reopened', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(<Drawer open side="Navigation">Content</Drawer>);

    rerender(<Drawer open={false} side="Navigation">Content</Drawer>);
    expect(container.querySelector('.me-wi-drawer-side-closing')).not.toBeNull();

    act(() => vi.advanceTimersByTime(100));
    rerender(<Drawer open side="Navigation">Content</Drawer>);
    expect(container.querySelector('.me-wi-drawer-side-closing')).toBeNull();

    act(() => vi.advanceTimersByTime(220));
    expect(container.querySelector('.me-wi-drawer-side')).not.toBeNull();

    rerender(<Drawer open={false} side="Navigation">Content</Drawer>);
    act(() => vi.advanceTimersByTime(220));
    expect(container.querySelector('.me-wi-drawer-side')).toBeNull();
  });
});
