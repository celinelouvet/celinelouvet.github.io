import { Box, Center, Stack, Text } from '@chakra-ui/react';
import * as React from 'react';

import { Loading } from 'src/components/core';
import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

const VerticalTimelineCreation = React.lazy(() =>
  import('../components/VerticalTimelineCreation').then((module) => ({
    default: module.VerticalTimelineCreation,
  })),
);

const ReviewAsked1 = React.lazy(() =>
  import('./components/reviewAsked').then((module) => ({
    default: module.ReviewAsked1,
  })),
);

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithThinColumn}
    title="Le fonctionnement"
    alignContent="flex-start"
    column1={
      <React.Suspense fallback={<Loading withText={false} />}>
        <VerticalTimelineCreation />
      </React.Suspense>
    }
  >
    <Stack width="100%" height="100%">
      <Box>
        <Text>La demande d’avis</Text>
      </Box>
      <Box width="100%" flexGrow="1">
        <Center width="100%" height="100%">
          <React.Suspense fallback={<Loading withText={false} />}>
            <ReviewAsked1 />
          </React.Suspense>
        </Center>
      </Box>
    </Stack>
  </SlideContent>
);

export const note = (
  <SlideNote>
    Deux semaines plus tard, Fairvioo envoie un email au consommateur pour lui demander son avis.
  </SlideNote>
);

const slide = { content, note };
export default slide;
