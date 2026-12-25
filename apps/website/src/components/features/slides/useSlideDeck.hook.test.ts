// @vitest-environment jsdom

import { cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { slideDecks } from 'src/components/slideDecks';

import { useSlideDeck } from './useSlideDeck.hook';

afterEach(() => {
  cleanup();
});

describe('useSlideDeck', () => {
  it('returns the slide deck of a known talk subject', () => {
    const { result } = renderHook(() => useSlideDeck('highway-to-fail'));

    expect(result.current).toEqual({
      error: null,
      slideDeck: slideDecks['highway-to-fail'],
    });
  });

  it('titles the page with the slide deck title, after the prefix', () => {
    renderHook(() => useSlideDeck('highway-to-fail', 'Notes'));

    expect(document.title).toBe(
      `Notes - ${slideDecks['highway-to-fail'].metadata.title}`,
    );
  });

  it('reports an unknown talk subject', () => {
    const { result } = renderHook(() => useSlideDeck('unknown-talk'));

    expect(result.current).toEqual({
      error: 'Talk not found',
      slideDeck: null,
    });
  });

  it('returns the slide deck from the first render', () => {
    const renderedSlideDecks: unknown[] = [];

    renderHook(() => {
      const { slideDeck } = useSlideDeck('highway-to-fail');
      renderedSlideDecks.push(slideDeck);
    });

    expect(renderedSlideDecks[0]).toBe(slideDecks['highway-to-fail']);
  });

  it('clears the error when the talk subject becomes known', () => {
    const { result, rerender } = renderHook(
      (props) => useSlideDeck(props.talkSubjectId),
      { initialProps: { talkSubjectId: 'unknown-talk' } },
    );

    rerender({ talkSubjectId: 'highway-to-fail' });

    expect(result.current).toEqual({
      error: null,
      slideDeck: slideDecks['highway-to-fail'],
    });
  });
});
