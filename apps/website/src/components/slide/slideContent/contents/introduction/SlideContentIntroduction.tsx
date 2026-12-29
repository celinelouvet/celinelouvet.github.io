import { Box, Center, HStack, Stack } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import type * as React from 'react';
import { BsArrowRight } from 'react-icons/bs';

import { H2Heading, List, Picture } from 'src/components/core';
import { socialIcon } from 'src/lib';

import { SlideContentTypes, colorMode } from '../../types';
import type { ContentIntroduction } from '../../types';
import { SlideContentWith2Columns } from '../content2Columns';

type SlideContentIntroductionProps = Omit<BoxProps, 'children'> &
  React.PropsWithChildren<ContentIntroduction>;

export const SlideContentIntroduction: React.FC<SlideContentIntroductionProps> =
  function SlideContentIntroduction(props) {
    const { author, descriptions, socials, ...restProps } = props;

    const Column1 = (
      <Center width="100%" height="100%">
        <Box width="80%" height="70%">
          <Picture size="full" />
        </Box>
      </Center>
    );

    const splitSocials = [] as (typeof socials)[];
    for (let i = 0; i < socials.length; i += 2) {
      splitSocials.push(socials.slice(i, i + 2));
    }

    return (
      <SlideContentWith2Columns
        column1={Column1}
        colormode={colorMode.light}
        {...restProps}
        type={SlideContentTypes.content2Columns}
      >
        <Stack height="100%" alignItems="stretch" justifyContent="center" gap="brand.200">
          <Box>
            <H2Heading variant="slide">{author}</H2Heading>
          </Box>

          <Box>
            <List.Root variant="plain">
              {descriptions.map((description, index) => (
                <List.TextItem
                  key={index}
                  icon={BsArrowRight}
                  ariaLabel={description}
                  text={description}
                />
              ))}
            </List.Root>
          </Box>

          <Box>
            <HStack gap="brand.200" alignItems="start">
              {splitSocials.map((split, splitIndex) => (
                <List.Root key={splitIndex} variant="plain" gap="brand.50">
                  {split.map(({ name, handle }, index) => (
                    <List.TextItem
                      key={index}
                      icon={socialIcon(name)}
                      ariaLabel={name}
                      text={handle}
                    />
                  ))}
                </List.Root>
              ))}
            </HStack>
          </Box>
        </Stack>
      </SlideContentWith2Columns>
    );
  };
