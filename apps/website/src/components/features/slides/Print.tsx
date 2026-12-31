import type * as React from 'react';

import { SlideDeck, ViewTypes } from 'src/components/slide';

import { useSlideDeck } from './useSlideDeck.hook';

interface PrintProps {
  talkSubjectId: string | undefined;
}

export const Print: React.FC<PrintProps> = function Print({ talkSubjectId }) {
  const { error, slideDeck } = useSlideDeck(talkSubjectId);

  if (error || !slideDeck) {
    return <div>Talk not found</div>;
  }

  const slides = slideDeck.slides();
  return <SlideDeck slides={slides} view={ViewTypes.print} />;
};
