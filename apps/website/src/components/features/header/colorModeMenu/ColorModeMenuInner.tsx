import { Button, Menu } from '@chakra-ui/react';
import type * as React from 'react';
import { useTranslation } from 'react-i18next';
import { BsChevronDown } from 'react-icons/bs';

import { ColorModeIcon } from 'src/components/ui';
import type { useLogger } from 'src/hooks';

import { ColorModeItem } from './ColorModeItem';
import { modes } from './colorModes';
import { useChangeColorMode } from './useChangeColorMode.hook';

type ColorModeMenuInnerProps = {
  log: ReturnType<typeof useLogger>['log'];
};

export const ColorModeMenuInner: React.FC<ColorModeMenuInnerProps> =
  function ColorModeMenuInner({ log }) {
    const { t } = useTranslation('header', { keyPrefix: 'colorModes' });
    const { colorMode, changeColorMode } = useChangeColorMode({
      onChange: (newMode, oldMode) => {
        log(`Color mode change`, { from: oldMode, to: newMode });
      },
    });

    return (
      <Menu.Root>
        <Menu.Trigger asChild>
          <Button as={Button} size="sm" justifyContent="space-between">
            <ColorModeIcon />
            {t('title')}

            <Menu.Indicator>
              <BsChevronDown />
            </Menu.Indicator>
          </Button>
        </Menu.Trigger>

        <Menu.Positioner width="var(--reference-width)">
          <Menu.Content
            backgroundColor={{ base: 'brand.900', _dark: 'brand.200' }}
          >
            <Menu.RadioItemGroup
              value={colorMode}
              onValueChange={(event) => changeColorMode(event.value)}
            >
              {modes.map((mode) => (
                <ColorModeItem key={mode} mode={mode} />
              ))}
            </Menu.RadioItemGroup>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    );
  };
