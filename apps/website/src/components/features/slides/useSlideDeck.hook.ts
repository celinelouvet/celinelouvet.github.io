import * as React from 'react';

import { slideDecks } from 'src/components/slideDecks';
import type { SlideDeck, SlideDeckKey } from 'src/components/slideDecks';

function findSlideDeck(talkSubjectId?: string): SlideDeck | null {
  if (talkSubjectId && talkSubjectId in slideDecks) {
    return slideDecks[talkSubjectId as SlideDeckKey];
  }
  return null;
}

export function useSlideDeck(talkSubjectId?: string, prefix = '') {
  const slideDeck = findSlideDeck(talkSubjectId);

  React.useEffect(() => {
    if (slideDeck) {
      const prefixTitle = prefix !== '' ? `${prefix} - ` : '';

      document.title = `${prefixTitle}${slideDeck.metadata.title}`;
    }
  }, [slideDeck, prefix]);

  return {
    error: slideDeck ? null : 'Talk not found',
    slideDeck,
  };
}
