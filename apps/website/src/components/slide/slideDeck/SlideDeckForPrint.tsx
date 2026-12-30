import { Box } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import { useSlideSize, useWindowSize } from './hooks';
import type { Print } from './types';

type SlideDeckForPrintProps = Omit<BoxProps, 'children'> &
  React.RefAttributes<HTMLDivElement> &
  React.PropsWithChildren<Print>;

export const SlideDeckForPrint: React.FC<SlideDeckForPrintProps> = function SlideDeckForPrint(
  props,
) {
  const { slides, ref, ...restProps } = props;

  const windowSize = useWindowSize();
  const contentProps = useSlideSize(windowSize);

  return (
    <>
      {slides.map(({ content }, index) => (
        <Box
          key={`content-${index}`}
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
