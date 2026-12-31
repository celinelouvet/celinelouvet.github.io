import { Stack } from '@chakra-ui/react';
import { formatDuration, intervalToDuration } from 'date-fns';
import type * as React from 'react';
import { useTranslation } from 'react-i18next';
import { BsBicycle, BsEnvelopeFill, BsGeoAltFill, BsGlobe, BsHourglassSplit } from 'react-icons/bs';

import { H2Heading, List } from 'src/components/core';
import type { Resume } from 'src/data';
import { useNow } from 'src/hooks';

interface InfosProps {
  resume: Resume;
}

export const Infos: React.FC<InfosProps> = function Infos({ resume }) {
  const { t } = useTranslation('resume', { keyPrefix: 'infos' });

  const { now } = useNow();

  const websiteName = resume.website.replace('https://', '');

  const experience = intervalToDuration({
    start: resume.firstExperience,
    end: now,
  });
  const yearsOfExperience = formatDuration(experience, { format: ['years'] });

  return (
    <Stack>
      <H2Heading>{t('title')}</H2Heading>

      <List.Root variant="plain">
        <List.LinkItem
          icon={BsEnvelopeFill}
          ariaLabel={t('email')}
          text={resume.email}
          href={`mailto:${resume.email}`}
        />

        <List.LinkItem
          icon={BsGlobe}
          ariaLabel={t('website')}
          text={websiteName}
          href={resume.website}
        />

        <List.TextItem
          icon={BsGeoAltFill}
          ariaLabel={t('location')}
          text={`${resume.location} (${resume.zipCode})`}
        />

        <List.TextItem
          icon={BsHourglassSplit}
          ariaLabel={t('experience')}
          text={t('yearsOfExperience', { experience: yearsOfExperience })}
        />

        <List.TextItem icon={BsBicycle} ariaLabel={t('hobbies')} text={resume.hobbies} />
      </List.Root>
    </Stack>
  );
};
