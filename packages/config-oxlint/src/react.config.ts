import { defineConfig } from 'oxlint';

import { reactPracticesOverrides } from './practices.config.ts';

export const reactConfig = defineConfig({
  plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import', 'react'],
  jsPlugins: [{ name: 'eslint-js', specifier: 'oxlint-plugin-eslint' }],
  rules: {
    'react/rules-of-hooks': 'error',
    'react/exhaustive-deps': 'error',
    'react/static-components': 'error',
    'react/use-memo': 'error',
    'react/preserve-manual-memoization': 'error',
    'react/incompatible-library': 'warn',
    'react/immutability': 'error',
    'react/globals': 'error',
    'react/refs': 'error',
    'react/set-state-in-effect': 'error',
    'react/error-boundaries': 'error',
    'react/purity': 'error',
    'react/set-state-in-render': 'error',
    'react/unsupported-syntax': 'warn',
    'react/only-export-components': ['warn', { allowConstantExport: true }],
  },
  overrides: [
    {
      files: ['**/slideDecks/*/contents/**'],
      rules: {
        'react/only-export-components': 'off',
      },
    },
    {
      files: ['**/*.tsx'],
      rules: {
        'import/no-named-as-default-member': 'off',
      },
    },
    ...reactPracticesOverrides,
  ],
});
