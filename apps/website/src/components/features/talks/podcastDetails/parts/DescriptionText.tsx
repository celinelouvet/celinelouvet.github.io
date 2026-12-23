import { chakra } from '@chakra-ui/react';
import type * as React from 'react';

import { type Podcast } from 'src/data';

export type DescriptionTextProps = Pick<Podcast, 'description'>;

export const DescriptionText: React.FC<DescriptionTextProps> =
  function DescriptionText({ description }) {
    if (!description) {
      return null;
    }

    return <chakra.span>{description}</chakra.span>;
  };
