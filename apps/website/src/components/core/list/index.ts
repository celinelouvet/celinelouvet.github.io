import { List as ChakraList } from '@chakra-ui/react';
import type { ThemingConfig } from '@chakra-ui/react';

import { LinkItem, TextItem } from './components';
import { listSlotRecipe } from './List.slot-recipe';

export const listSlotRecipes = {
  list: listSlotRecipe,
} as ThemingConfig['slotRecipes'];

export type ListParts = typeof ChakraList & {
  TextItem: typeof TextItem;
  LinkItem: typeof LinkItem;
};

export const List = { ...ChakraList } as ListParts;

List.TextItem = TextItem;
List.LinkItem = LinkItem;
