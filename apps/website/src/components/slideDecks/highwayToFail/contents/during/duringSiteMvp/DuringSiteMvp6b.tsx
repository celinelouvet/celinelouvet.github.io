import { Text } from '@chakra-ui/react';
import * as React from 'react';

import { Loading } from 'src/components/core';
import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

const VerticalTimelineDuring = React.lazy(() =>
  import('../components/VerticalTimelineDuring').then((module) => ({
    default: module.VerticalTimelineDuring,
  })),
);

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithThinColumn}
    title="Si je devais le refaire ?"
    alignContent="flex-start"
    column1={
      <React.Suspense fallback={<Loading withText={false} />}>
        <VerticalTimelineDuring />
      </React.Suspense>
    }
    topRightCorner="Mars 2018"
  >
    <Text>Ne surtout pas le coder !</Text>
  </SlideContent>
);

export const note = (
  <SlideNote>
    <Text>Je ne le ferai surtout pas !</Text>
    <Text>
      En le codant, j’ai perdu un temps très précieux qui a servi à créer un truc qui n’apporte
      aucune valeur !
    </Text>
  </SlideNote>
);

const slide = { content, note };
export default slide;
