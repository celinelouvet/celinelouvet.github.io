import { Text } from '@chakra-ui/react';
import type * as React from 'react';

import type { Education } from 'src/data';

export const EducationFullname: React.FC<{ education: Education }> =
  function EducationFullname({ education }) {
    if (!education.fullname) {
      return null;
    }

    return <Text>{education.fullname}</Text>;
  };
