'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { styleCss } from '../generated/styleCss';
import type { ThemeName } from '../types';

export interface ShadowRootProps {
  children: ReactNode;
  /** Theme applied inside the shadow root. Independent of parent. */
  theme?: ThemeName;
  /** Extra CSS injected inside the shadow root. */
  extraCss?: string;
  /** Class on the inner wrapper. */
  className?: string;
}

/**
 * Render children inside a shadow root.
 * Inject compiled library CSS. Set `data-theme` inside. Parent theme does not leak.
 */
export function ShadowRoot({ children, theme, extraCss, className }: ShadowRootProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<ShadowRoot | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    setRoot(shadow);
  }, []);

  return (
    <div ref={hostRef} data-me-wi-shadow-host="">
      {root
        ? createPortal(
            <>
              <style>{styleCss}</style>
              {extraCss ? <style>{extraCss}</style> : null}
              <div className={className} data-theme={theme ?? 'me-wi-light'} data-me-wi-shadow-root="">
                {children}
              </div>
            </>,
            root,
          )
        : null}
    </div>
  );
}
