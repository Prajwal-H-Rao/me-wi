import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { BaseProps } from '../../types';
import { cn } from '../../lib/cn';

const TOAST_TRANSITION_DURATION = 220;

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'>, BaseProps {
  children?: ReactNode;
  /** Vertical position. */
  vertical?: 'top' | 'middle' | 'bottom';
  /** Horizontal position. */
  horizontal?: 'start' | 'center' | 'end';
  /** Open state. When false, renders nothing. */
  open?: boolean;
  /** Auto-dismiss delay in milliseconds. Set to 0 to disable. */
  duration?: number;
  /** Called when close is requested. */
  onClose?: () => void;
}

/** Toast container. Put `Alert` inside. */
export function Toast({
  size,
  color,
  foreground,
  background,
  borderColor,
  theme,
  variant,
  className,
  style,
  id,
  vertical = 'bottom',
  horizontal = 'end',
  open = true,
  duration = 5000,
  onClose,
  children,
  ...rest
}: ToastProps) {
  const [isMounted, setIsMounted] = useState(open);
  const [dismissed, setDismissed] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const previousOpen = useRef(open);

  useEffect(() => {
    if (open === previousOpen.current) return;
    previousOpen.current = open;

    if (open) {
      setIsMounted(true);
      setDismissed(false);
      setIsClosing(false);
      return;
    }

    setDismissed(false);
    if (isMounted) setIsClosing(true);
  }, [open, isMounted]);

  const dismiss = useCallback(() => {
    if (!isMounted || isClosing) return;
    setDismissed(true);
    setIsClosing(true);
    onClose?.();
  }, [isClosing, isMounted, onClose]);

  useEffect(() => {
    if (!open || !isMounted || dismissed || isClosing || duration <= 0) return;
    const timer = setTimeout(dismiss, duration);
    return () => clearTimeout(timer);
  }, [open, isMounted, dismissed, isClosing, duration, dismiss]);

  useEffect(() => {
    if (!isMounted || !isClosing) return;
    const timer = setTimeout(() => {
      setIsMounted(false);
      setIsClosing(false);
    }, TOAST_TRANSITION_DURATION);
    return () => clearTimeout(timer);
  }, [isMounted, isClosing]);

  if (!isMounted) return null;
  return (
    <>
      <div
        id={id}
        data-theme={theme}
        className={cn('toast', 'me-wi-toast', className, `toast-${vertical}`, `toast-${horizontal}`, (isClosing || !open) && 'me-wi-toast-exiting')}
        style={{
          color: foreground,
          background: background ?? 'color-mix(in srgb, var(--color-base-100) 72%, transparent)',
          borderColor,
          '--me-wi-color': color,
          zIndex: 9999,
          ...style,
        } as CSSProperties}
        {...rest}
      >
        {onClose ? (
          <button type="button" aria-label="Close" className="me-wi-toast-close" onClick={dismiss} style={{ position: 'absolute', top: '0.25rem', right: '0.25rem', background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1 }}>x</button>
        ) : null}
        {children}
      </div>
    </>
  );
}
