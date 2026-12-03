import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Button } from '../components/Button';
import { ShadowRoot } from './ShadowRoot';

describe('ShadowRoot', () => {
  it('renders children inside shadow root', () => {
    const { container } = render(
      <ShadowRoot theme="me-wi-dark">
        <button>hi</button>
      </ShadowRoot>,
    );
    const host = container.querySelector('[data-me-wi-shadow-host]') as HTMLElement;
    expect(host).toBeTruthy();
    const shadow = host.shadowRoot;
    expect(shadow).toBeTruthy();
    expect(shadow?.textContent).toContain('hi');
  });

  it('applies theme inside shadow root', () => {
    const { container } = render(
      <ShadowRoot theme="me-wi-dark">
        <button>hi</button>
      </ShadowRoot>,
    );
    const host = container.querySelector('[data-me-wi-shadow-host]') as HTMLElement;
    const inner = host.shadowRoot?.querySelector('[data-me-wi-shadow-root]');
    expect(inner?.getAttribute('data-theme')).toBe('me-wi-dark');
  });

  it('injects a style element', () => {
    const { container } = render(
      <ShadowRoot>
        <button>hi</button>
      </ShadowRoot>,
    );
    const host = container.querySelector('[data-me-wi-shadow-host]') as HTMLElement;
    expect(host.shadowRoot?.querySelector('style')).toBeTruthy();
  });

  it('Button shadow flag creates shadow root', () => {
    const { container } = render(<Button shadow theme="me-wi-light">x</Button>);
    const host = container.querySelector('[data-me-wi-shadow-host]') as HTMLElement;
    expect(host?.shadowRoot).toBeTruthy();
    expect(host.shadowRoot?.querySelector('button')).toBeTruthy();
  });
});
