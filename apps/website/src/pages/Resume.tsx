import { Box } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import { PageContainer } from 'src/components/core';
import { Header, Resume as ResumeContent } from 'src/components/features';
import { useResume } from 'src/hooks';

interface ResumePageProps extends Omit<BoxProps, 'children'>, React.RefAttributes<HTMLDivElement> {}

export const ResumePage: React.FC<ResumePageProps> = function ResumePage(props) {
  const { ref, ...restProps } = props;

  const resume = useResume();

  return (
    <Box ref={ref} {...restProps}>
      <Header />
      <PageContainer>
        <ResumeContent resume={resume} />
      </PageContainer>
    </Box>
  );
};
