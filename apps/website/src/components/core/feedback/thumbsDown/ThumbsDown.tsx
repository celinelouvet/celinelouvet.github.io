import { Alert, Stack, useSlotRecipe } from '@chakra-ui/react';
import type { SlotRecipeProps } from '@chakra-ui/react';
import * as React from 'react';
import { FaThumbsDown } from 'react-icons/fa';

interface ThumbsDownVariantProps extends SlotRecipeProps<'thumbsDown'> {
  title?: string;
}

interface ThumbsDownProps
  extends
    Omit<Alert.RootProps, 'title'>,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<ThumbsDownVariantProps> {}

export const ThumbsDown: React.FC<ThumbsDownProps> = function ThumbsDown(props) {
  const { title, children, ref, ...restProps } = props;

  const recipe = useSlotRecipe({ key: 'thumbsDown' });
  const styles = recipe(restProps);

  return (
    <Alert.Root status="warning" css={styles.root} ref={ref} {...restProps}>
      <Alert.Indicator css={styles.indicator} as={FaThumbsDown} />
      <Stack width="100%" height="100%">
        {title ? <Alert.Title css={styles.title}>{title}</Alert.Title> : null}
        <Alert.Description css={styles.description}>{children}</Alert.Description>
      </Stack>
    </Alert.Root>
  );
};
