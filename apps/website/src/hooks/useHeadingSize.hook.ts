import { useBreakpointValue } from '@chakra-ui/react';

export function useHeadingSize() {
  return useBreakpointValue<'md' | 'lg'>({ base: 'md', lg: 'lg' });
}
