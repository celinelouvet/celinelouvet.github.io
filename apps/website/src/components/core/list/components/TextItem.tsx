import { List, chakra } from '@chakra-ui/react';
import type * as React from 'react';
import { type IconType } from 'react-icons';

import { Tooltip } from 'src/components/core';
import { capitalize } from 'src/lib';

export type TextItemProps = {
  icon?: IconType;
  ariaLabel: string;
  text: string;
};

export const TextItem: React.FC<TextItemProps> = ({
  icon,
  ariaLabel,
  text,
}) => {
  const capitalizedAriaLabel = capitalize(ariaLabel);

  const Icon = icon ? (
    <List.Indicator as={icon} marginTop="-1" verticalAlign="middle" />
  ) : null;

  return (
    <List.Item aria-label={capitalizedAriaLabel}>
      <Tooltip label={capitalizedAriaLabel}>
        <chakra.span>
          {Icon}
          {text}
        </chakra.span>
      </Tooltip>
    </List.Item>
  );
};
