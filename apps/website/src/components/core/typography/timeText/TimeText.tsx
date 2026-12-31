import { chakra, useRecipe } from '@chakra-ui/react';
import type { RecipeVariantProps, TextProps } from '@chakra-ui/react';
import * as React from 'react';

import { timeTextRecipe } from './TimeText.recipe';

interface TimeTextVariantProps extends RecipeVariantProps<typeof timeTextRecipe> {
  hours?: number | undefined;
  minutes?: number | undefined;
  seconds?: number | undefined;
}

interface TimeTextProps
  extends
    TextProps,
    React.RefAttributes<HTMLSpanElement>,
    React.PropsWithChildren<TimeTextVariantProps> {}

export const TimeText: React.FC<TimeTextProps> = function TimeText(props) {
  const { hours, minutes = 0, seconds = 0, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: timeTextRecipe });
  const styles = recipe();

  const pad = (value?: number) => (value !== undefined ? value.toString().padStart(2, '0') : '');

  const text = [hours, minutes, seconds]
    .filter((value) => value !== undefined)
    .map((value) => pad(value))
    .join(':');

  return (
    <chakra.span css={styles} {...restProps} ref={ref}>
      {text}
    </chakra.span>
  );
};
