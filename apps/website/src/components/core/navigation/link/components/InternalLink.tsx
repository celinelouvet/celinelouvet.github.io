'use client';

import { Link } from '@chakra-ui/react';
import type { LinkProps, RecipeProps } from '@chakra-ui/react';
import * as React from 'react';
import { NavLink } from 'react-router';

type InternalLinkVariantProps = RecipeProps<'link'> & {
  to: string;
};

export interface InternalLinkProps
  extends
    LinkProps,
    React.RefAttributes<HTMLAnchorElement>,
    React.PropsWithChildren<InternalLinkVariantProps> {}

export const InternalLink: React.FC<InternalLinkProps> = function InternalLink(props) {
  const { children, to, ref, ...restProps } = props;

  return (
    <Link asChild variant="plain" ref={ref} {...restProps}>
      <NavLink to={to}>{children}</NavLink>
    </Link>
  );
};
