import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders label', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy();
  });

  it('default size m', () => {
    render(<Button>x</Button>);
    expect(screen.getByRole('button').className).toContain('btn-md');
  });

  it('size s', () => {
    render(<Button size="s">x</Button>);
    expect(screen.getByRole('button').className).toContain('btn-sm');
  });

  it('size l', () => {
    render(<Button size="l">x</Button>);
    expect(screen.getByRole('button').className).toContain('btn-lg');
  });

  it('custom size', () => {
    render(<Button size="3rem">x</Button>);
    const el = screen.getByRole('button');
    expect(el.className).not.toContain('btn-sm');
    expect(el.style.getPropertyValue('--size')).toBe('3rem');
  });

  it('custom numeric size px', () => {
    render(<Button size={40}>x</Button>);
    expect(screen.getByRole('button').style.getPropertyValue('--size')).toBe('40px');
  });

  it('color token', () => {
    render(<Button color="tertiary">x</Button>);
    expect(screen.getByRole('button').className).toContain('btn-tertiary');
  });

  it('custom color', () => {
    render(<Button color="#123456">x</Button>);
    expect(screen.getByRole('button').style.getPropertyValue('--btn-color')).toBe('#123456');
  });

  it('variant outline', () => {
    render(<Button variant="outline">x</Button>);
    expect(screen.getByRole('button').className).toContain('btn-outline');
  });

  it('theme', () => {
    render(<Button theme="me-wi-dark">x</Button>);
    expect(screen.getByRole('button').getAttribute('data-theme')).toBe('me-wi-dark');
  });

  it('click', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>x</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
