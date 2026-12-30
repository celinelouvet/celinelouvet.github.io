import { Container as ChakraContainer, useRecipe } from '@chakra-ui/react';
import type { ContainerProps, RecipeVariantProps } from '@chakra-ui/react';
import * as React from 'react';

import { pageContainerRecipe } from './PageContainer.recipe';

type PageContainerVariantProps = RecipeVariantProps<typeof pageContainerRecipe>;

export interface PageContainerProps
  extends
    ContainerProps,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<PageContainerVariantProps> {}

export const PageContainer: React.FC<PageContainerProps> = function PageContainer(props) {
  const { children, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: pageContainerRecipe });
  const styles = recipe(restProps);

  return (
    <ChakraContainer css={styles} ref={ref} {...restProps}>
      {children}
    </ChakraContainer>
  );
};
