import { Alert, Stack, useSlotRecipe } from '@chakra-ui/react';
import type { SlotRecipeProps } from '@chakra-ui/react';
import * as React from 'react';
import { FaBomb } from 'react-icons/fa';

interface FailureVariantProps extends SlotRecipeProps<'failure'> {
  title?: string;
}

interface FailureProps
  extends
    Omit<Alert.RootProps, 'title'>,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<FailureVariantProps> {}

export const Failure: React.FC<FailureProps> = function Failure(props) {
  const { title, children, ref, ...restProps } = props;

  const recipe = useSlotRecipe({ key: 'failure' });
  const styles = recipe(restProps);

  return (
    <Alert.Root css={styles.root} status="error" ref={ref} {...restProps}>
      <Alert.Indicator as={FaBomb} css={styles.indicator} />
      <Stack width="100%" height="100%">
        {title ? <Alert.Title css={styles.title}>{title}</Alert.Title> : null}
        <Alert.Description css={styles.description}>{children}</Alert.Description>
      </Stack>
    </Alert.Root>
  );
};
