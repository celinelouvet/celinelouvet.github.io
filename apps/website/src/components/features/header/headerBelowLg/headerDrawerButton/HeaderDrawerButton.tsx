import { Button, useRecipe } from '@chakra-ui/react';
import type { ButtonProps, RecipeVariantProps } from '@chakra-ui/react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';

import type { Section } from '../../sections';
import { headerDrawerButtonRecipe } from './HeaderDrawerButton.recipe';

interface HeaderDrawerButtonVariantProps extends RecipeVariantProps<
  typeof headerDrawerButtonRecipe
> {
  section: Section;
}

interface HeaderDrawerButtonProps
  extends
    ButtonProps,
    React.RefAttributes<HTMLButtonElement>,
    React.PropsWithChildren<HeaderDrawerButtonVariantProps> {}

export const HeaderDrawerButton: React.FC<HeaderDrawerButtonProps> = function HeaderDrawerButton(
  props,
) {
  const { section, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: headerDrawerButtonRecipe });
  const styles = recipe(restProps);

  const { t } = useTranslation('header', { keyPrefix: 'nav' });

  return (
    <Button asChild size="2xl" variant="plain" ref={ref} css={styles} {...restProps}>
      <NavLink to={section.to}>{t(section.slug)}</NavLink>
    </Button>
  );
};
