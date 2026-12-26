//@ts-check

import reactHooks from 'eslint-plugin-react-hooks';
import { reactRefresh } from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { reactPracticesConfig } from './practices.config.mjs';

export const reactConfig = tseslint.config(
  // react-hooks
  reactHooks.configs.flat.recommended,
  {
    rules: {
      'react-hooks/exhaustive-deps': 'error',
    },
  },

  // react-refresh
  {
    plugins: {
      'react-refresh': reactRefresh.plugin,
    },
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
  {
    files: ['**/slideDecks/*/contents/**'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },

  // ts parser
  {
    files: ['**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      sourceType: 'module',
    },
  },

  {
    files: ['**/*.tsx'],
    rules: {
      'import-x/no-named-as-default-member': 'off',
    },
  },

  ...reactPracticesConfig,
);
