import { defineConfig } from 'tsup';
import type { Options } from 'tsup';

export default defineConfig((options: Options) => ({
  entryPoints: ['server/index.ts'],
  clean: true,
  sourcemap: true,
  format: ['cjs'],
  target: 'node26',
  ...options,
}));
