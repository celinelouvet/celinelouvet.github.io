import { Link as ChakraLink } from '@chakra-ui/react';
import type { LinkProps as ChakraLinkProps } from '@chakra-ui/react';

import { ExternalLink, InternalLink } from './components';
import type { ExternalLinkProps, InternalLinkProps } from './components';

export type LinkParts = typeof ChakraLink & {
  External: typeof ExternalLink;
  Internal: typeof InternalLink;
};

export type LinkProps = ChakraLinkProps & ExternalLinkProps & InternalLinkProps;

export const Link = { ...ChakraLink } as LinkParts;

Link.External = ExternalLink;
Link.Internal = InternalLink;
