import { chakra, useRecipe } from '@chakra-ui/react';
import type { HeadingProps as ChakraHeadingProps, RecipeVariantProps } from '@chakra-ui/react';
import * as React from 'react';

import { h3HeadingRecipe } from './H3Heading.recipe';

type H3HeadingVariantProps = RecipeVariantProps<typeof h3HeadingRecipe>;

export interface H3HeadingProps
  extends
    Omit<ChakraHeadingProps, 'size'>,
    React.RefAttributes<HTMLHeadingElement>,
    React.PropsWithChildren<H3HeadingVariantProps> {}

export const H3Heading: React.FC<H3HeadingProps> = function H3Heading(props) {
  const { children, ref, ...restProps } = props;
  const recipe = useRecipe({ recipe: h3HeadingRecipe });
  const styles = recipe(restProps);

  return (
    <chakra.h3 css={styles} {...restProps} ref={ref}>
      {children}
    </chakra.h3>
  );
};
