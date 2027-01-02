import { Box, List, Text } from '@chakra-ui/react';
import * as React from 'react';

import { Loading } from 'src/components/core';
import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

const VerticalTimelineCreation = React.lazy(() =>
  import('../components/VerticalTimelineCreation').then((module) => ({
    default: module.VerticalTimelineCreation,
  })),
);

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithThin2Columns}
    title="La rencontre"
    alignContent="flex-start"
    column1={
      <React.Suspense fallback={<Loading withText={false} />}>
        <VerticalTimelineCreation />
      </React.Suspense>
    }
    column2={
      <Box width="100%" height="100%">
        <Text>Ils ont :</Text>
        <List.Root variant="slide">
          <List.Item>l’idée,</List.Item>
          <List.Item>fait une étude de marché,</List.Item>
          <List.Item>le moyen de se démarquer,</List.Item>
          <List.Item>un business model,</List.Item>
          <List.Item>un business plan.</List.Item>
        </List.Root>
      </Box>
    }
    topRightCorner="Mi-Décembre 2017"
  ></SlideContent>
);

export const note = (
  <SlideNote>
    <Text>Ils ont :</Text>
    <List.Root variant="slide">
      <List.Item>l’idée,</List.Item>
      <List.Item>fait une étude de marché,</List.Item>
      <List.Item>réfléchi à un moyen de se démarquer,</List.Item>
      <List.Item>défini un business model,</List.Item>
      <List.Item>réalisé un business plan.</List.Item>
    </List.Root>
  </SlideNote>
);

const slide = { content, note };
export default slide;
