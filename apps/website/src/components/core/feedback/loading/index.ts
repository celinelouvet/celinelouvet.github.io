import type { ThemingConfig } from '@chakra-ui/react';

import { loadingSlotRecipe } from './Loading.slot-recipe';

export { Loading } from './Loading';

export const slotRecipe = {
  loading: loadingSlotRecipe,
} as ThemingConfig['slotRecipes'];
