import { Text } from '@chakra-ui/react';

import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';
import { Tiles } from 'src/components/slideDecks/components';
import type { Tile } from 'src/components/slideDecks/components';

const data = [
  { text: 'Besoin fonctionnel', shown: true },
  { text: 'Règles', shown: false },
] satisfies Tile[];

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithContent}
    title="Pourquoi ?"
    alignContent="flex-start"
  >
    <Tiles data={data} />
  </SlideContent>
);

export const note = (
  <SlideNote>
    <Text>C’est un moyen de répondre à un besoin fonctionnel</Text>
  </SlideNote>
);

const slide = { content, note };
export default slide;
