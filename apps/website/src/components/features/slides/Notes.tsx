import type * as React from 'react';

import { SlideDeck, ViewTypes } from 'src/components/slide';

import { useSlideDeck } from './useSlideDeck.hook';

interface NotesProps {
  talkSubjectId: string | undefined;
}

export const Notes: React.FC<NotesProps> = function Notes({ talkSubjectId }) {
  const { error, slideDeck } = useSlideDeck(talkSubjectId, 'Notes');

  if (error || !slideDeck) {
    return <div>Talk not found</div>;
  }

  const slides = slideDeck.slides();

  return <SlideDeck slides={slides} view={ViewTypes.notes} messageRoot="talk" />;
};
