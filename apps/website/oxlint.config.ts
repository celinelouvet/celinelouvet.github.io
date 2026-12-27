import { reactConfig, storybookConfig, tsConfig } from '@repo/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [tsConfig, reactConfig, storybookConfig],
  ignorePatterns: ['dist', '.storybook'],
});
