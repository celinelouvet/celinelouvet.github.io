import { Spinner, Stack, Text, useSlotRecipe } from '@chakra-ui/react';
import type { StackProps } from '@chakra-ui/react';
import type * as React from 'react';
import { useTranslation } from 'react-i18next';

interface LoadingProps extends StackProps, React.RefAttributes<HTMLDivElement> {
  withText: boolean;
}

export const Loading: React.FC<LoadingProps> = function Loading(props) {
  const { ref, withText, ...restProps } = props;
  const { t } = useTranslation('common');

  const recipe = useSlotRecipe({ key: 'loading' });
  const styles = recipe(restProps);

  return (
    <Stack css={styles.root} ref={ref} {...restProps}>
      <Spinner css={styles.spinner} />
      {withText ? <Text css={styles.text}>{t('loading')}</Text> : null}
    </Stack>
  );
};
