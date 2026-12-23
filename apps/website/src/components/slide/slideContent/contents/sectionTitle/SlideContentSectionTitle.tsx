import { Box, type BoxProps, Stack } from '@chakra-ui/react';
import type * as React from 'react';

import { H1Heading } from 'src/components/core';

import { type ContentSectionTitle } from '../../types';

type SlideContentSectionTitleProps = Omit<BoxProps, 'children'> &
  React.PropsWithChildren<ContentSectionTitle>;

export const SlideContentSectionTitle: React.FC<SlideContentSectionTitleProps> =
  function SlideContentSectionTitle(props) {
    const { title, ...restProps } = props;
    return (
      <Box
        width="100%"
        height="100%"
        padding="brand.300"
        backgroundColor="brand.700"
        color="brand.200"
        {...restProps}
      >
        <Stack
          width="100%"
          height="100%"
          alignItems="center"
          justifyContent="center"
        >
          <Box>
            <H1Heading variant="slide">{title}</H1Heading>
          </Box>
        </Stack>
      </Box>
    );
  };
