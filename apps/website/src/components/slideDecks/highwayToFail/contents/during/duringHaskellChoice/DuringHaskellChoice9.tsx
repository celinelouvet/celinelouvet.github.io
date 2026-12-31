import { Grid, GridItem, Stack, Text } from '@chakra-ui/react';
import * as React from 'react';

import { Loading } from 'src/components/core';
import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

const VerticalTimelineDuring = React.lazy(() =>
  import('../components/VerticalTimelineDuring').then((module) => ({
    default: module.VerticalTimelineDuring,
  })),
);

const strikethrough =
  'linear-gradient(to left top, transparent 48%, currentColor 49.5%, currentColor 50.5%, transparent 52%)';

const commonStyle = {
  width: 'brand.400',
  marginBottom: '0',
  paddingBottom: '0',
};
const strikedStyle = {
  ...commonStyle,
  background: strikethrough,
};

export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithThin2Columns}
    title="Pourquoi Haskell ?"
    alignContent="flex-start"
    topRightCorner="Mars 2018"
    column1={
      <React.Suspense fallback={<Loading withText={false} />}>
        <VerticalTimelineDuring />
      </React.Suspense>
    }
    column2={
      <Stack height="100%" justifyContent="center">
        <Text>Envie d’un langage compilé</Text>
        <Text>Envie de fun</Text>
        <Text>Envie de découverte</Text>
      </Stack>
    }
  >
    <Grid
      templateColumns="brand.500 brand.500"
      templateRows="repeat(1fr, 6)"
      alignItems="center"
      justifyItems="center"
      columnGap="brand.100"
      textAlign="center"
    >
      <GridItem>
        <Text {...strikedStyle}>NodeJs</Text>
      </GridItem>
      <GridItem></GridItem>
      <GridItem></GridItem>
      <GridItem>
        <Text {...strikedStyle}>Ruby</Text>
      </GridItem>
      <GridItem>
        <Text {...strikedStyle}>PHP</Text>
      </GridItem>
      <GridItem></GridItem>
      <GridItem></GridItem>
      <GridItem>
        <Text {...strikedStyle}>Scala</Text>
      </GridItem>
      <GridItem>
        <Text {...strikedStyle}>Java</Text>
      </GridItem>
      <GridItem></GridItem>
      <GridItem></GridItem>
      <GridItem
        borderColor="brand.500"
        borderWidth="3px"
        borderStyle="solid"
        borderRadius="0.3em"
        backgroundColor="brand.700"
      >
        <Text {...commonStyle}>Haskell</Text>
      </GridItem>
    </Grid>
  </SlideContent>
);

export const note = (
  <SlideNote>
    <Text>
      Et « magiquement », j’atterris sur Haskell, c’est-à-dire précisément ce que j’avais en tête,
      car le language m’attirait.
    </Text>
    <Text>C’est là qu’on voit que mon choix était totalement biaisé.</Text>
    <Text>J’ai choisi un langage juste parce qu’il m’intéressait.</Text>
  </SlideNote>
);

const slide = { content, note };
export default slide;
