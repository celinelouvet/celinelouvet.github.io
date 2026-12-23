import { List, chakra } from '@chakra-ui/react';
import type * as React from 'react';
import { type IconType } from 'react-icons';

import { Link, Tooltip } from 'src/components/core';
import { capitalize } from 'src/lib';

export type LinkItemProps = {
  icon?: IconType;
  ariaLabel: string;
  text: string;
  href?: string;
  to?: string;
};

export const LinkItem: React.FC<LinkItemProps> = ({
  icon,
  ariaLabel,
  text,
  href,
  to,
}) => {
  const capitalizedAriaLabel = capitalize(ariaLabel);

  const Icon = icon ? (
    <List.Indicator as={icon} marginTop="-1" verticalAlign="middle" />
  ) : null;

  const ExternalLink = href ? (
    <Tooltip label={capitalizedAriaLabel}>
      <Link.External href={href}>
        {Icon}
        <chakra.span>{text}</chakra.span>
      </Link.External>
    </Tooltip>
  ) : null;

  const InternalLink = to ? (
    <Tooltip label={capitalizedAriaLabel}>
      <Link.Internal to={to}>
        {Icon}
        <chakra.span>{text}</chakra.span>
      </Link.Internal>
    </Tooltip>
  ) : null;

  return (
    <List.Item aria-label={capitalizedAriaLabel}>
      {ExternalLink}
      {InternalLink}
    </List.Item>
  );
};
