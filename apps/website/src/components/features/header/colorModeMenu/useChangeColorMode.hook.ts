import * as React from 'react';

import { useColorMode } from 'src/components/ui';

import { isColorMode } from './colorModes';
import type { ColorMode } from './colorModes';

interface UseChangeColorModeProps {
  onChange: (newMode: ColorMode, oldMode: string | undefined) => void;
}

export function useChangeColorMode({ onChange }: UseChangeColorModeProps) {
  const { colorMode, setColorMode } = useColorMode();

  const changeColorMode = React.useCallback(
    (value?: string | string[]): void => {
      const mode = Array.isArray(value) ? value[0] : value;

      if (mode && isColorMode(mode)) {
        setColorMode(mode);
        onChange(mode, colorMode);
      }
    },
    [colorMode, onChange, setColorMode],
  );

  return { colorMode, changeColorMode };
}
