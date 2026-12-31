import { Icon, IconButton, useRecipe } from '@chakra-ui/react';
import type { IconButtonProps, RecipeVariantProps } from '@chakra-ui/react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { BsList } from 'react-icons/bs';

import { headerMenuTriggerRecipe } from './HeaderMenuTrigger.recipe';

interface HeaderMenuTriggerVariantProps extends RecipeVariantProps<typeof headerMenuTriggerRecipe> {
  open: boolean;
  toggle: () => void;
}

interface HeaderMenuTriggerProps
  extends
    IconButtonProps,
    React.RefAttributes<HTMLButtonElement>,
    React.PropsWithChildren<HeaderMenuTriggerVariantProps> {}

export const HeaderMenuTrigger: React.FC<HeaderMenuTriggerProps> = function HeaderMenuTrigger(
  props,
) {
  const { open, toggle, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: headerMenuTriggerRecipe });
  const styles = recipe(restProps);

  const { t } = useTranslation('header', { keyPrefix: 'nav' });
  const buttonLabel = t(open ? 'open' : 'close');

  return (
    <IconButton
      aria-label={buttonLabel}
      onClick={() => toggle()}
      size="2xl"
      variant="plain"
      ref={ref}
      css={styles}
      {...restProps}
    >
      <Icon as={BsList} />
    </IconButton>
  );
};
