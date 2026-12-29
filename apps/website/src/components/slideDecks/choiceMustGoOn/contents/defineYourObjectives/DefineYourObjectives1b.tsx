import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

import { Tiles } from '../../../components/tiles';
import type { Tile } from '../../../components/tiles';

const data = [
  { text: 'Besoin défini', shown: false },
  { text: 'Priorités définies', shown: false },
  { text: 'Faire des choix', shown: false },
] satisfies Tile[];

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithContent}
    title="Réponse au besoin"
    alignContent="flex-start"
  >
    <Tiles data={data} />
  </SlideContent>
);

export const note = <SlideNote></SlideNote>;

const slide = { content, note };
export default slide;
