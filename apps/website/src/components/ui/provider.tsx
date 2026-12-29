'use client';

import { ChakraProvider } from '@chakra-ui/react';

import { customSystem } from 'src/theme';

import { ColorModeProvider } from './color-mode';
import type { ColorModeProviderProps } from './color-mode';

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={customSystem}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  );
}
