import { QrCode as ChakraQrCode, useSlotRecipe } from '@chakra-ui/react';
import type { SlotRecipeProps } from '@chakra-ui/react';
import * as React from 'react';

interface QrCodeVariantProps extends SlotRecipeProps<'qrCode'> {
  value?: string;
}

interface QrCodeProps
  extends
    ChakraQrCode.RootProps,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<QrCodeVariantProps> {}

export const QrCode: React.FC<QrCodeProps> = function QrCode(props) {
  const { value, ref, ...restProps } = props;

  const recipe = useSlotRecipe({ key: 'qrCode' });
  const styles = recipe(restProps);

  return (
    <ChakraQrCode.Root
      value={value}
      encoding={{ ecc: 'Q' }}
      css={styles.root}
      ref={ref}
      {...restProps}
    >
      <ChakraQrCode.Frame css={styles.frame}>
        <ChakraQrCode.Pattern css={styles.pattern} />
      </ChakraQrCode.Frame>
    </ChakraQrCode.Root>
  );
};
