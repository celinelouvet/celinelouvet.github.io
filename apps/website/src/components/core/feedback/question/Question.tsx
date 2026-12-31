import { Alert, Stack, useSlotRecipe } from '@chakra-ui/react';
import type { SlotRecipeProps } from '@chakra-ui/react';
import * as React from 'react';
import { FaQuestion } from 'react-icons/fa';

interface QuestionVariantProps extends SlotRecipeProps<'question'> {
  title?: string;
}

interface QuestionProps
  extends
    Omit<Alert.RootProps, 'title'>,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<QuestionVariantProps> {}

export const Question: React.FC<QuestionProps> = function Question(props) {
  const { title, children, ref, ...restProps } = props;

  const recipe = useSlotRecipe({ key: 'question' });
  const styles = recipe(restProps);

  return (
    <Alert.Root status="warning" css={styles.root} ref={ref} {...restProps}>
      <Alert.Indicator as={FaQuestion} css={styles.indicator} />
      <Stack width="100%" height="100%">
        {title ? <Alert.Title css={styles.title}>{title}</Alert.Title> : null}
        <Alert.Description css={styles.description}>{children}</Alert.Description>
      </Stack>
    </Alert.Root>
  );
};
