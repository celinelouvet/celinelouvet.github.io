import { tsConfig } from '@repo/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [tsConfig],
  ignorePatterns: ['dist'],
});
