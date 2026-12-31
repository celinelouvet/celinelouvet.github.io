import { Stack, Text } from '@chakra-ui/react';
import type * as React from 'react';

interface DescriptionsProps {
  descriptions: string[] | undefined;
}

export const Descriptions: React.FC<DescriptionsProps> = function Descriptions({ descriptions }) {
  if (!descriptions) {
    return null;
  }

  return (
    <Stack gap="0" _print={{ breakInside: 'avoid' }}>
      {descriptions.map((description, index) => (
        <Text key={index} marginBottom="0">
          {description}
        </Text>
      ))}
    </Stack>
  );
};
