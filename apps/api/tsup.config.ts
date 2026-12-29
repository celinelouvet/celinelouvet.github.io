import { defineConfig } from 'tsup';
import type { Options } from 'tsup';

export default defineConfig((options: Options) => ({
  entryPoints: ['src/index.ts'],
  clean: true,
  sourcemap: true,
  format: ['cjs'],
  target: 'node26',
  ...options,
}));
