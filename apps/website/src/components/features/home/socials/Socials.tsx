import { Box } from '@chakra-ui/react';
import type * as React from 'react';
import { useTranslation } from 'react-i18next';

import { H2Heading, List } from 'src/components/core';
import { type Social } from 'src/data';
import { socialIcon } from 'src/lib';

export type SocialsProps = {
  socials: Social[];
};

export const Socials: React.FC<SocialsProps> = function Socials({ socials }) {
  const { t } = useTranslation('home', { keyPrefix: 'socials' });

  return (
    <Box>
      <H2Heading>{t('title')}</H2Heading>

      <List.Root gap="1" variant="plain" fontSize={{ base: 'sm', sm: 'md' }}>
        {socials.map(({ name, handle, link }, index) => (
          <List.LinkItem
            key={index}
            icon={socialIcon(name)}
            ariaLabel={name}
            text={`@${handle}`}
            href={link}
          />
        ))}
      </List.Root>
    </Box>
  );
};
