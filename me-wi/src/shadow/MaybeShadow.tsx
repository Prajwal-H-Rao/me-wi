'use client';

import type { ReactNode } from 'react';
import type { ThemeName } from '../types';
import { ShadowRoot } from './ShadowRoot';

export interface MaybeShadowProps {
  /** `true` renders inside a shadow root. */
  shadow?: boolean;
  /** Theme. Applied inside shadow root when `shadow` is `true`. */
  theme?: ThemeName;
  children: ReactNode;
  className?: string;
  /** Extra CSS injected inside the shadow root. */
  extraCss?: string;
}

/** Wrap children in a shadow root when `shadow` is `true`. */
export function MaybeShadow({ shadow, theme, children, className, extraCss }: MaybeShadowProps) {
  if (!shadow) return <>{children}</>;
  return (
    <ShadowRoot theme={theme ?? 'me-wi-light'} className={className} extraCss={extraCss}>
      {children}
    </ShadowRoot>
  );
}
