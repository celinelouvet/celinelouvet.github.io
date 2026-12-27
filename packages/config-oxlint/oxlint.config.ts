import { defineConfig } from 'oxlint';

import { tsConfig } from './src/index.ts';

export default defineConfig({
  extends: [tsConfig],
});
