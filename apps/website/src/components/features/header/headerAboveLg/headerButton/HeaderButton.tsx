import { Button, useRecipe } from '@chakra-ui/react';
import type { ButtonProps, RecipeVariantProps } from '@chakra-ui/react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';

import type { Section } from '../../sections';
import { headerButtonRecipe } from './HeaderButton.recipe';

interface HeaderButtonVariantProps extends RecipeVariantProps<typeof headerButtonRecipe> {
  section: Section;
}

interface HeaderButtonProps
  extends
    ButtonProps,
    React.RefAttributes<HTMLButtonElement>,
    React.PropsWithChildren<HeaderButtonVariantProps> {}

export const HeaderButton: React.FC<HeaderButtonProps> = function HeaderButton(props) {
  const { section, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: headerButtonRecipe });
  const styles = recipe(restProps);

  const { t } = useTranslation('header', { keyPrefix: 'nav' });

  return (
    <Button asChild size="2xl" variant="plain" ref={ref} css={styles} {...restProps}>
      <NavLink to={section.to}>{t(section.slug)}</NavLink>
    </Button>
  );
};
