import { defineConfig } from 'tsup';
import type { Options } from 'tsup';

export default defineConfig((options: Options) => ({
  entryPoints: ['src/index.ts'],
  clean: true,
  dts: true,
  sourcemap: true,
  format: ['cjs', 'esm'],
  target: 'node26',
  ...options,
}));
