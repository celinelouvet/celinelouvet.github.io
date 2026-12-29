import { Box, ButtonGroup, Flex, For } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import { HeaderContainer } from 'src/components/core';

import { ColorModeMenu } from '../colorModeMenu';
import { LanguageMenu } from '../languageMenu';
import { sections } from '../sections';
import type { Section } from '../sections';
import { HeaderButton } from './headerButton';

export const HeaderAboveLg = React.forwardRef<HTMLDivElement, BoxProps>(
  function HeaderAboveLg(props, ref) {
    return (
      <Box ref={ref} {...props}>
        <Flex bgGradient="brand" marginBottom="3" paddingBottom="1.5">
          <HeaderContainer>
            <ButtonGroup gap="4">
              <For each={sections}>
                {(section: Section) => <HeaderButton key={section.slug} section={section} />}
              </For>
            </ButtonGroup>
          </HeaderContainer>
        </Flex>

        <Flex alignItems="center" justifyContent="end" gap="2" paddingRight="6">
          <LanguageMenu />
          <ColorModeMenu />
        </Flex>
      </Box>
    );
  },
);
