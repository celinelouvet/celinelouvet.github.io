import { Box, Stack } from '@chakra-ui/react';
import type * as React from 'react';

import { H1Heading, H2Heading, Picture } from 'src/components/core';
import { type Resume } from 'src/data';

export type SummaryProps = {
  resume: Pick<Resume, 'firstname' | 'lastname' | 'title'>;
};

export const Summary: React.FC<SummaryProps> = function Summary({ resume }) {
  const fullname = `${resume.firstname} ${resume.lastname}`;

  return (
    <Stack alignItems="center" gap="6">
      <Picture size="lg" />

      <Box textAlign="center">
        <H1Heading>{fullname}</H1Heading>
        <H2Heading>{resume.title}</H2Heading>
      </Box>
    </Stack>
  );
};
