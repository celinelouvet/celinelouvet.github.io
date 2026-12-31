import { Box, chakra, useRecipe } from '@chakra-ui/react';
import type { RecipeVariantProps, TextProps } from '@chakra-ui/react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

import type { RemoteType } from 'src/data';

import { remoteTextRecipe } from './RemoteText.recipe';

interface RemoteTextVariantProps extends RecipeVariantProps<typeof remoteTextRecipe> {
  remote: RemoteType | undefined;
}

interface RemoteTextProps
  extends
    TextProps,
    React.RefAttributes<HTMLSpanElement>,
    React.PropsWithChildren<RemoteTextVariantProps> {}

export const RemoteText: React.FC<RemoteTextProps> = function RemoteText(props) {
  const { remote, ref, ...restProps } = props;

  const { t } = useTranslation('common', { keyPrefix: 'remoteType' });
  const recipe = useRecipe({ recipe: remoteTextRecipe });
  const styles = recipe(restProps);

  if (!remote || remote === 'NONE') {
    return null;
  }

  return (
    <chakra.span css={styles} {...restProps} ref={ref}>
      <Box display={{ base: 'none', md: 'inline', _print: 'inline' }}>
        <chakra.span marginRight="2">—</chakra.span>
      </Box>
      <chakra.span>{t(remote)}</chakra.span>
    </chakra.span>
  );
};
