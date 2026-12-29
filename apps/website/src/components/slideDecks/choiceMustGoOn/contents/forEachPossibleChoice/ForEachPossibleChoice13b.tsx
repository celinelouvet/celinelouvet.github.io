import { Stack } from '@chakra-ui/react';

import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

import { Tiles } from '../../../components/tiles';
import type { Tile } from '../../../components/tiles';

const items = [
  { title: 'Essentielle', text: 'Problème à résoudre', shown: false },
  { title: 'Obligatoire', text: 'Contraintes techniques', shown: false },
  {
    title: 'Accidentelle',
    text: 'Mauvaise décision ou exécution',
    shown: false,
  },
] satisfies Tile[];

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithContent}
    title="Complexités"
    alignContent="flex-start"
  >
    <Stack width="100%" height="100%" gap="brand.100">
      <Tiles data={items} />
    </Stack>
  </SlideContent>
);

export const note = <SlideNote></SlideNote>;

const slide = { content, note };
export default slide;
