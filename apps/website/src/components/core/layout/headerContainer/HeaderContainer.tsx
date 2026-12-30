import { Container as ChakraContainer, useRecipe } from '@chakra-ui/react';
import type { ContainerProps, RecipeVariantProps } from '@chakra-ui/react';
import * as React from 'react';

import { headerContainerRecipe } from './HeaderContainer.recipe';

type HeaderContainerVariantProps = RecipeVariantProps<typeof headerContainerRecipe>;

export interface HeaderContainerProps
  extends
    ContainerProps,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<HeaderContainerVariantProps> {}

export const HeaderContainer: React.FC<HeaderContainerProps> = function HeaderContainer(props) {
  const { children, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: headerContainerRecipe });
  const styles = recipe(restProps);

  return (
    <ChakraContainer css={styles} ref={ref} {...restProps}>
      {children}
    </ChakraContainer>
  );
};
