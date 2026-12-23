# Monorepo & tooling

Applies to: any `package.json`, `turbo.json`, `tsconfig*.json`, `eslint.config.mjs`, `tsup.config.ts`, `jest.config.*`, and `tools/**`.

Read the practices relevant to your change.

| Practice | Rule |
|---|---|
| [pin-exact-dependency-versions](pin-exact-dependency-versions.md) | Pin exact dependency versions: no `^` or `~` |
| [one-dependency-upgrade-per-commit](one-dependency-upgrade-per-commit.md) | Upgrade one dependency per commit, titled `Upgrade <package>` |
| [repo-scope-for-shared-packages](repo-scope-for-shared-packages.md) | Shared packages and tools are named `@repo/<name>`; apps have bare names (`website`, `api`) |
| [internal-dependencies-star-version](internal-dependencies-star-version.md) | Internal dependencies are `"@repo/<name>": "*"` |
| [packages-declare-type-module](packages-declare-type-module.md) | Every package declares `"type": "module"` |
| [standard-package-config-files](standard-package-config-files.md) | Each package has `eslint.config.mjs`, `tsconfig.json` extending `@repo/typescript-config`, `tsconfig.eslint.json` and `turbo.json` with `"extends": ["//"]` |
| [standard-package-scripts](standard-package-scripts.md) | Standard scripts: `build`, `dev`, `lint`, `lint:fix`, `typecheck`, `test`, `clean`; tools define `clean`, `typecheck` and their own task, and test with `node --test` |
| [tsup-config-shape](tsup-config-shape.md) | `defineConfig((options) => ({ …, clean, sourcemap, target: 'node24', ...options }))`; apps CJS only, libraries CJS + ESM with `dts` |
| [declare-env-vars-in-turbo-json](declare-env-vars-in-turbo-json.md) | Declare runtime env vars in the package's `turbo.json` `env` |
| [env-var-and-client-global-names](env-var-and-client-global-names.md) | Env vars are `UPPER_SNAKE`; client-side globals are `__X__` defines |
| [tools-run-typescript-directly](tools-run-typescript-directly.md) | Tools run `node src/run.ts`, import with `.ts` and `node:`, parse args with `parseArgs`, write to `_generated/` |
| [jest-shared-presets](jest-shared-presets.md) | Jest uses `"preset": "@repo/jest-presets/node"` (or `/browser`) |
