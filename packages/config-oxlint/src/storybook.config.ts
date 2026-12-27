import { defineConfig } from 'oxlint';

export const storybookConfig = defineConfig({
  jsPlugins: ['eslint-plugin-storybook'],
  overrides: [
    {
      files: ['**/*.{stories,story}.{ts,tsx,js,jsx,mjs,cjs}'],
      rules: {
        'storybook/await-interactions': 'error',
        'storybook/context-in-play-function': 'error',
        'storybook/default-exports': 'error',
        'storybook/hierarchy-separator': 'warn',
        'storybook/no-redundant-story-name': 'warn',
        'storybook/no-renderer-packages': 'error',
        'storybook/prefer-pascal-case': 'warn',
        'storybook/static-csf-properties': 'error',
        'storybook/story-exports': 'error',
        'storybook/use-storybook-expect': 'error',
        'storybook/use-storybook-testing-library': 'error',
        'react/rules-of-hooks': 'off',
        'import/no-anonymous-default-export': 'off',
      },
    },
  ],
});
