import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

import { Tiles } from '../../../components/tiles';
import type { Tile } from '../../../components/tiles';

const data = [
  { title: 'Must have', text: 'Obligatoire', shown: false },
  { title: 'Should have', text: 'Présent, si possible', shown: false },
  { title: 'Could have', text: 'Bonus', shown: false },
  { title: 'Won’t have', text: 'Non nécessaire, pour l’instant', shown: false },
] satisfies Tile[];

export const content = (
  <SlideContent type={SlideContentTypes.titleWithContent} title="MoSCoW" alignContent="flex-start">
    <Tiles data={data} />
  </SlideContent>
);

export const note = <SlideNote></SlideNote>;

const slide = { content, note };
export default slide;
