import type * as React from 'react';

import { H4Heading } from 'src/components/core';

interface RoleTextProps {
  role: string | undefined;
}

export const RoleText: React.FC<RoleTextProps> = function RoleText({ role }) {
  if (!role) {
    return null;
  }

  return <H4Heading _print={{ breakAfter: 'avoid' }}>{role}</H4Heading>;
};
