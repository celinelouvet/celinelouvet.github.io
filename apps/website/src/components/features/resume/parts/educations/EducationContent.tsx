import { Flex } from '@chakra-ui/react';
import type * as React from 'react';

import type { Education } from 'src/data';

import { EducationDiploma } from './EducationDiploma';
import { EducationFullname } from './EducationFullname';
import { EducationHeader } from './EducationHeader';

export const EducationContent: React.FC<{ education: Education }> =
  function EducationContent({ education }) {
    return (
      <Flex direction="column">
        <EducationHeader education={education} />
        <EducationFullname education={education} />
        <EducationDiploma education={education} />
      </Flex>
    );
  };
