import { Grid, Stack, chakra } from '@chakra-ui/react';
import type * as React from 'react';

type GivenProps = {
  text: string;
  and?: string;
  shown: string[];
};
type WhenProps = {
  text: string;
  shown: string[];
};
type ThenProps = {
  text: string;
  and?: string;
  shown: string[];
};

type GivenWhenThenProps = {
  given: GivenProps;
  when: WhenProps;
  then: ThenProps;
};

const titleStyle = {
  fontWeight: '700',
};

const Given: React.FC<GivenProps> = function Given({ text, and, shown }) {
  return (
    <Grid
      templateColumns="1fr 3fr"
      columnGap="brand.100"
      rowGap="0"
      width="100%"
    >
      <chakra.span {...titleStyle}>Etant donné que</chakra.span>
      <chakra.span opacity={shown.includes('text') ? 1 : 0}>{text}</chakra.span>

      {and && (
        <>
          <chakra.span {...titleStyle}>Et que</chakra.span>
          <chakra.span opacity={shown.includes('and') ? 1 : 0}>
            {and}
          </chakra.span>
        </>
      )}
    </Grid>
  );
};

const When: React.FC<WhenProps> = function When({ text, shown }) {
  return (
    <Grid
      templateColumns="1fr 3fr"
      columnGap="brand.100"
      rowGap="0"
      width="100%"
    >
      <chakra.span {...titleStyle}>Lorsque</chakra.span>
      <chakra.span opacity={shown.includes('text') ? 1 : 0}>{text}</chakra.span>
    </Grid>
  );
};

const Then: React.FC<ThenProps> = function Then({ text, and, shown }) {
  return (
    <Grid
      templateColumns="1fr 3fr"
      columnGap="brand.100"
      rowGap="0"
      width="100%"
    >
      <chakra.span {...titleStyle}>Alors</chakra.span>
      <chakra.span opacity={shown.includes('text') ? 1 : 0}>{text}</chakra.span>
      {and && (
        <>
          <chakra.span {...titleStyle}>Et</chakra.span>
          <chakra.span opacity={shown.includes('and') ? 1 : 0}>
            {and}
          </chakra.span>
        </>
      )}
    </Grid>
  );
};

export const GivenWhenThen: React.FC<GivenWhenThenProps> =
  function GivenWhenThen({ given, when, then }) {
    return (
      <Stack width="100%" gap="brand.175">
        <Given {...given} />
        <When {...when} />
        <Then {...then} />
      </Stack>
    );
  };
