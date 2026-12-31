import { defineSlotRecipe } from '@chakra-ui/react';

export const loadingSlotRecipe = defineSlotRecipe({
  slots: ['root', 'spinner', 'text'],

  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8',
      justifyContent: 'center',
      alignItems: 'center',
    },
    spinner: {
      color: 'brand.500',
      animationDuration: '0.8s',
      borderWidth: '6px',
      '--spinner-size': 'sizes.20',
    },
    text: {
      fontSize: 'xl',
    },
  },
});
