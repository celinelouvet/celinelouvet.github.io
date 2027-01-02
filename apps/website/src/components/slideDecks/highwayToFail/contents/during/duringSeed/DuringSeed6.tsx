import { Box, Center, Text } from '@chakra-ui/react';
import * as React from 'react';

import { Loading } from 'src/components/core';
import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

const VerticalTimelineDuring = React.lazy(() =>
  import('../components/VerticalTimelineDuring').then((module) => ({
    default: module.VerticalTimelineDuring,
  })),
);
const Acquisition4 = React.lazy(() =>
  import('./components/Acquisition4').then((module) => ({
    default: module.Acquisition4,
  })),
);

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithThinColumn}
    title="Les levées"
    alignContent="flex-start"
    column1={
      <React.Suspense fallback={<Loading withText={false} />}>
        <VerticalTimelineDuring />
      </React.Suspense>
    }
  >
    <Center height="100%">
      <Box height="100%">
        <React.Suspense fallback={<Loading withText={false} />}>
          <Acquisition4 />
        </React.Suspense>
      </Box>
    </Center>
  </SlideContent>
);

export const note = (
  <SlideNote>
    <Text>Bien entendu, pour le publier, il faut l’avoir développé</Text>
  </SlideNote>
);

const slide = { content, note };
export default slide;
