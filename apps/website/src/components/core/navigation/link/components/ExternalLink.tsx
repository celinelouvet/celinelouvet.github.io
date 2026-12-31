import { Icon, Link } from '@chakra-ui/react';
import type { LinkProps, RecipeProps } from '@chakra-ui/react';
import * as React from 'react';
import { LuExternalLink } from 'react-icons/lu';

interface ExternalLinkVariantProps extends RecipeProps<'link'> {
  href: string;
}

interface ExternalLinkProps
  extends
    Omit<LinkProps, 'href'>,
    React.RefAttributes<HTMLAnchorElement>,
    React.PropsWithChildren<ExternalLinkVariantProps> {}

export const ExternalLink: React.FC<ExternalLinkProps> = function ExternalLink(props) {
  const { children, href, ref, ...restProps } = props;

  return (
    <Link
      href={href}
      variant="plain"
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      {...restProps}
    >
      {children} <Icon as={LuExternalLink} _print={{ display: 'none' }} />
    </Link>
  );
};
