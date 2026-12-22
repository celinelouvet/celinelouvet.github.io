import { Box, Stack } from '@chakra-ui/react';
import type * as React from 'react';
import { useTranslation } from 'react-i18next';

import { H2Heading } from 'src/components/core';
import { type Training } from 'src/data';

import { TrainingContent } from './TrainingContent';

export type TrainingsProps = {
  trainings: Training[];
};

export const Trainings: React.FC<TrainingsProps> = function Trainings({
  trainings,
}) {
  const { t } = useTranslation('resume', { keyPrefix: 'trainings' });

  return (
    <Stack
      id="trainings"
      gap="4"
      _print={{ breakBefore: 'page', breakInside: 'avoid' }}
    >
      <H2Heading>{t('title')}</H2Heading>

      <Stack gap="8">
        {trainings.map((training) => (
          <Box key={training.topic}>
            <TrainingContent training={training} />
          </Box>
        ))}
      </Stack>
    </Stack>
  );
};
