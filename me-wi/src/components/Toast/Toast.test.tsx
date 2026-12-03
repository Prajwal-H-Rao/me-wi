import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { Toast } from './Toast';

afterEach(() => {
  vi.useRealTimers();
});

describe('Toast', () => {
  it('auto-dismisses after the configured duration', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();

    render(<Toast duration={1200} onClose={onClose}>Saved</Toast>);

    expect(screen.getByText('Saved')).toBeTruthy();
    act(() => vi.advanceTimersByTime(1199));
    expect(screen.getByText('Saved')).toBeTruthy();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText('Saved')).toBeNull();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('auto-dismisses after five seconds by default', () => {
    vi.useFakeTimers();

    render(<Toast>Default duration</Toast>);

    act(() => vi.advanceTimersByTime(4999));
    expect(screen.getByText('Default duration')).toBeTruthy();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText('Default duration')).toBeNull();
  });

  it('stays open when duration is zero', () => {
    vi.useFakeTimers();

    render(<Toast duration={0}>Persistent</Toast>);

    act(() => vi.advanceTimersByTime(10_000));
    expect(screen.getByText('Persistent')).toBeTruthy();
  });

  it('uses a translucent surface style', () => {
    const { container } = render(<Toast>Translucent</Toast>);

    const toast = container.querySelector<HTMLDivElement>('.me-wi-toast');
    expect(toast).not.toBeNull();
    expect(toast?.style.backdropFilter).toBe('blur(10px)');
    expect(toast?.style.background).toContain('82%');
  });
});
