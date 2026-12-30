import { Box, Flex, useDisclosure } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';
import { useLocation } from 'react-router';

import { HeaderContainer } from 'src/components/core';
import { useResume } from 'src/hooks';

import { ColorModeMenu } from '../colorModeMenu';
import { LanguageMenu } from '../languageMenu';
import { useActiveSection } from '../useActiveSection.hook';
import { HeaderDrawer } from './headerDrawer';
import { HeaderMenuTitle } from './headerMenuTitle';
import { HeaderMenuTrigger } from './headerMenuTrigger';

interface HeaderBelowLgProps extends BoxProps, React.RefAttributes<HTMLDivElement> {}

export const HeaderBelowLg: React.FC<HeaderBelowLgProps> = function HeaderBelowLg(props) {
  const { ref, ...restProps } = props;

  const { pathname } = useLocation();
  const { slug: activeSlug } = useActiveSection(pathname);

  const { open, onToggle } = useDisclosure();
  const { firstname, lastname } = useResume();

  const fullname = `${firstname} ${lastname}`;

  return (
    <Box ref={ref} {...restProps}>
      <Flex backgroundGradient="brand" marginBottom="3" paddingBottom="1.5" paddingLeft="4">
        <HeaderContainer justifyContent="space-between">
          <HeaderMenuTitle slug={activeSlug} />
          <HeaderMenuTrigger open={open} toggle={onToggle} />
        </HeaderContainer>
      </Flex>

      <Flex
        alignItems={{ base: 'stretch', sm: 'center' }}
        justifyContent={{ base: 'center', sm: 'flex-end' }}
        direction={{ base: 'column', sm: 'row' }}
        gap="2"
        paddingLeft="6"
        paddingRight="6"
      >
        <LanguageMenu />
        <ColorModeMenu />
      </Flex>

      <HeaderDrawer title={fullname} open={open} toggle={onToggle} />
    </Box>
  );
};
