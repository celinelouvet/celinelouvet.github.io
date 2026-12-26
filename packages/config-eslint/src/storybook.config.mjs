//@ts-check

import { configs } from 'eslint-plugin-storybook';
import tseslint from 'typescript-eslint';

export const storybookConfig = tseslint.config(
  configs['flat/recommended'],
  {
    ignores: ['.storybook'],
  },
);
