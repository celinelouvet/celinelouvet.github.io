//@ts-check

// Lint rules enforcing the practices in docs/practices/.
// Each rule's message points to the practice it enforces.

import tseslint from 'typescript-eslint';

// docs/practices/website/no-default-exports.md
export const tsPracticesConfig = tseslint.config(
  {
    files: ['**/*.{ts,tsx,mts}'],
    rules: {
      'import-x/no-default-export': 'error',
    },
  },
  {
    // Files where a framework or a convention requires a default export.
    files: [
      '**/*.config.*',
      '**/eslint.config.mjs',
      '**/.storybook/**',
      '**/*.stories.tsx',
      '**/slideDecks/**',
      '**/src/data/**',
      '**/src/locales/**',
      '**/src/App.tsx',
      '**/src/lib/i18n/config.ts',
    ],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
);

export const reactPracticesConfig = tseslint.config();
