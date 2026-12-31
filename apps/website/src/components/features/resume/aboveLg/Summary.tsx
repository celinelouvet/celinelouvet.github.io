import { Center, Stack } from '@chakra-ui/react';
import type { StackProps as ChakraStackProps } from '@chakra-ui/react';
import type * as React from 'react';

import { Picture } from 'src/components/core';
import type { Resume } from 'src/data';

import { Infos, Remotes, Skills, Socials } from '../parts';

interface SummaryProps extends Omit<ChakraStackProps, 'children'> {
  resume: Resume;
}

export const Summary: React.FC<SummaryProps> = function Summary({ resume, ...props }) {
  return (
    <Stack
      backgroundColor={{ base: 'brand.900', _dark: 'brand.200' }}
      gap="6"
      padding="6"
      paddingTop="0"
      {...props}
    >
      <Center marginTop="neg.picture.space.half">
        <Picture size="lg" />
      </Center>
      <Infos resume={resume} />
      <Remotes remotes={resume.remotes} />
      <Skills skills={resume.skills} />
      <Socials socials={resume.socials} />
    </Stack>
  );
};
