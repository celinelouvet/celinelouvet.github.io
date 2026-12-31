import { Alert, Stack, useSlotRecipe } from '@chakra-ui/react';
import type { SlotRecipeProps } from '@chakra-ui/react';
import * as React from 'react';
import { FaThumbsUp } from 'react-icons/fa';

interface ThumbsUpVariantProps extends SlotRecipeProps<'thumbsUp'> {
  title?: string;
}

interface ThumbsUpProps
  extends
    Omit<Alert.RootProps, 'title'>,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<ThumbsUpVariantProps> {}

export const ThumbsUp: React.FC<ThumbsUpProps> = function ThumbsUp(props) {
  const { title, children, ref, ...restProps } = props;

  const recipe = useSlotRecipe({ key: 'thumbsUp' });
  const styles = recipe(restProps);

  return (
    <Alert.Root status="success" css={styles.root} ref={ref} {...restProps}>
      <Alert.Indicator css={styles.indicator} as={FaThumbsUp} />
      <Stack width="100%" height="100%">
        {title ? <Alert.Title css={styles.title}>{title}</Alert.Title> : null}
        <Alert.Description css={styles.description}>{children}</Alert.Description>
      </Stack>
    </Alert.Root>
  );
};
