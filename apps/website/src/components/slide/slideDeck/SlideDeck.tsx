import { Text } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import { SlideDeckForContent } from './SlideDeckForContent';
import { SlideDeckForNotes } from './SlideDeckForNotes';
import { SlideDeckForPrint } from './SlideDeckForPrint';
import { SlideDeckForPrintNotes } from './SlideDeckForPrintNotes';
import { ViewTypes } from './types';
import type { All } from './types';

export type SlideDeckProps = Omit<BoxProps, 'children'> &
  React.RefAttributes<HTMLDivElement> &
  React.PropsWithChildren<All>;

export const SlideDeck: React.FC<SlideDeckProps> = function SlideDeck(props) {
  switch (props.view) {
    case ViewTypes.content:
      return <SlideDeckForContent {...props} />;

    case ViewTypes.notes:
      return <SlideDeckForNotes {...props} />;

    case ViewTypes.print:
      return <SlideDeckForPrint {...props} />;

    case ViewTypes.printNotes:
      return <SlideDeckForPrintNotes {...props} />;

    default:
      <Text>Unknown type</Text>;
  }
};
