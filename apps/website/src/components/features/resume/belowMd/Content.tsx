import { Stack } from '@chakra-ui/react';
import type { StackProps as ChakraStackProps } from '@chakra-ui/react';
import type * as React from 'react';

import type { Resume } from 'src/data';

import {
  Certifications,
  Description,
  Educations,
  Experiences,
  PdfDownloader,
  Podcasts,
  Talks,
  Trainings,
  VolunteeringWorks,
} from '../parts';

interface ContentProps extends Omit<ChakraStackProps, 'children'> {
  resume: Resume;
}

export const Content: React.FC<ContentProps> = function Content({ resume }) {
  return (
    <Stack gap="8" padding="6">
      <Stack direction="row-reverse" gap="6" alignItems="center" _print={{ display: 'none' }}>
        <PdfDownloader />
      </Stack>

      <Description descriptions={resume.descriptions} />
      <Experiences experiences={resume.experiences} />
      <Talks resume={resume} />
      <Podcasts resume={resume} />
      <Educations educations={resume.educations} />
      <Trainings trainings={resume.trainings} />
      <Certifications certifications={resume.certifications} />
      <VolunteeringWorks volunteeringWorks={resume.volunteering} />
    </Stack>
  );
};
