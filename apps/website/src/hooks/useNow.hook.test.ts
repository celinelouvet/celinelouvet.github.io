// @vitest-environment jsdom

import { cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useNow } from './useNow.hook';

describe('useNow', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('returns the date of the first render', () => {
    vi.useFakeTimers({ now: new Date('2026-12-28T10:00:00Z') });

    const { result } = renderHook(() => useNow());

    expect(result.current.now).toEqual(new Date('2026-12-28T10:00:00Z'));
  });

  it('keeps the same date across re-renders', () => {
    vi.useFakeTimers({ now: new Date('2026-12-28T10:00:00Z') });
    const { result, rerender } = renderHook(() => useNow());

    vi.setSystemTime(new Date('2026-12-29T10:00:00Z'));
    rerender();

    expect(result.current.now).toEqual(new Date('2026-12-28T10:00:00Z'));
  });
});
