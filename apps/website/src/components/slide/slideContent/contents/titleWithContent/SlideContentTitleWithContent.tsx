import { Box, Flex, HStack, Stack } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import type * as React from 'react';

import { H2Heading, H3Heading } from 'src/components/core';

import type { ContentTitleWithContent } from '../../types';

interface SlideContentTitleWithContentProps
  extends Omit<BoxProps, 'title'>, React.PropsWithChildren<ContentTitleWithContent> {}

export const SlideContentTitleWithContent: React.FC<SlideContentTitleWithContentProps> =
  function SlideContentTitleWithContent({
    title,
    topRightCorner: topRightCornerContent,
    allowOverflow = false,
    children,
    ...props
  }) {
    const titleWithCorner = topRightCornerContent ? (
      <HStack gap="brand.100" alignItems="baseline">
        <H2Heading variant="slide" flex="1">
          {title}
        </H2Heading>
        <H3Heading variant="slide">{topRightCornerContent}</H3Heading>
      </HStack>
    ) : (
      <H2Heading variant="slide">{title}</H2Heading>
    );

    return (
      <Box
        width="100%"
        height="100%"
        padding="brand.300"
        backgroundColor="brand.900"
        color="brand.100"
        {...props}
      >
        <Stack
          width="100%"
          height="100%"
          alignItems="stretch"
          gap="brand.100"
          overflow={allowOverflow ? 'visible' : 'hidden'}
        >
          <Box>{titleWithCorner}</Box>
          <Flex
            flexGrow="1"
            justifyContent="center"
            alignItems="flex-start"
            overflow={allowOverflow ? 'visible' : 'hidden'}
          >
            {children}
          </Flex>
        </Stack>
      </Box>
    );
  };
