import { Box } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import { useCurrentPosition, useSlideSize, useWindowSize } from './hooks';
import type { Content } from './types';

type SlideDeckForContentProps = Omit<BoxProps, 'children'> &
  React.RefAttributes<HTMLDivElement> &
  React.PropsWithChildren<Content>;

export const SlideDeckForContent: React.FC<SlideDeckForContentProps> = function SlideDeckForContent(
  props,
) {
  const { slides, messageRoot, ref, ...restProps } = props;

  const currentPosition = useCurrentPosition(messageRoot, slides.length);

  const windowSize = useWindowSize();
  const contentProps = useSlideSize(windowSize);

  return (
    <>
      {slides.map(({ content }, index) => (
        <Box
          key={`content-${index}`}
          display={index !== currentPosition ? 'none' : ''}
          userSelect="none"
          {...contentProps}
          {...restProps}
          backgroundColor="gray.900"
          ref={ref}
        >
          {content}
        </Box>
      ))}
    </>
  );
};
