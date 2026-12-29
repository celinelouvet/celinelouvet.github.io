import { Link as ChakraLink } from '@chakra-ui/react';

import { ExternalLink, InternalLink } from './components';

export type LinkParts = typeof ChakraLink & {
  External: typeof ExternalLink;
  Internal: typeof InternalLink;
};

export const Link = { ...ChakraLink } as LinkParts;

Link.External = ExternalLink;
Link.Internal = InternalLink;
