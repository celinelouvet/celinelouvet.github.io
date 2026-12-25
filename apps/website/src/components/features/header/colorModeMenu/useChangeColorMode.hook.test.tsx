// @vitest-environment jsdom

import { act, cleanup, renderHook } from '@testing-library/react';
import type * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ColorModeProvider } from 'src/components/ui';

import { useChangeColorMode } from './useChangeColorMode.hook';

function LightModeProvider({ children }: React.PropsWithChildren) {
  return (
    <ColorModeProvider defaultTheme="light" enableSystem={false}>
      {children}
    </ColorModeProvider>
  );
}

function renderChangeColorMode() {
  const onChange = vi.fn();
  const { result } = renderHook(() => useChangeColorMode({ onChange }), {
    wrapper: LightModeProvider,
  });
  return { onChange, result };
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe('useChangeColorMode', () => {
  it('starts with the default color mode', () => {
    const { result } = renderChangeColorMode();

    expect(result.current.colorMode).toBe('light');
  });

  it('changes the color mode and reports the change', () => {
    const { onChange, result } = renderChangeColorMode();

    act(() => result.current.changeColorMode('dark'));

    expect(result.current.colorMode).toBe('dark');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('dark', 'light');
  });

  it('uses the first value of a list', () => {
    const { onChange, result } = renderChangeColorMode();

    act(() => result.current.changeColorMode(['dark', 'light']));

    expect(result.current.colorMode).toBe('dark');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('dark', 'light');
  });

  it.each([
    ['no value', undefined],
    ['an empty value', ''],
    ['an empty list', []],
    ['an unknown color mode', 'blue'],
    ['a list starting with an unknown color mode', ['blue', 'dark']],
  ])('keeps the color mode for %s', (_, value) => {
    const { onChange, result } = renderChangeColorMode();

    act(() => result.current.changeColorMode(value));

    expect(result.current.colorMode).toBe('light');
    expect(onChange).not.toHaveBeenCalled();
  });
});
