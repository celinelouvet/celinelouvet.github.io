import { Box } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import { HeaderAboveLg } from './headerAboveLg';
import { HeaderBelowLg } from './headerBelowLg';

interface HeaderProps extends Omit<BoxProps, 'children'>, React.RefAttributes<HTMLDivElement> {}

export const Header: React.FC<HeaderProps> = function Header(props) {
  const { ref, ...restProps } = props;

  return (
    <>
      <Box display={{ base: 'none', lg: 'block' }} ref={ref} {...restProps}>
        <HeaderAboveLg />
      </Box>
      <Box display={{ base: 'block', lg: 'none' }} ref={ref} {...restProps}>
        <HeaderBelowLg />
      </Box>
    </>
  );
};
