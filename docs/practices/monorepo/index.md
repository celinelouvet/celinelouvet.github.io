# Monorepo & tooling

Applies to: any `package.json`, `turbo.json`, `tsconfig*.json`, `eslint.config.mjs`, `tsup.config.ts`, `vitest.config.*`, and `tools/**`.

Read the practices relevant to your change.

| Practice | Rule |
|---|---|
| [pin-exact-dependency-versions](pin-exact-dependency-versions.md) | Pin exact dependency versions: no `^` or `~` |
| [one-dependency-upgrade-per-commit](one-dependency-upgrade-per-commit.md) | Upgrade one dependency per commit, titled `Upgrade <package>` |
| [repo-scope-for-shared-packages](repo-scope-for-shared-packages.md) | Shared packages and tools are named `@repo/<name>`; apps have bare names (`website`, `api`) |
| [internal-dependencies-workspace-protocol](internal-dependencies-workspace-protocol.md) | Internal dependencies are `"@repo/<name>": "workspace:*"` |
| [packages-declare-type-module](packages-declare-type-module.md) | Every package declares `"type": "module"` |
| [standard-package-config-files](standard-package-config-files.md) | Each package has `eslint.config.mjs`, `tsconfig.json` extending `@repo/typescript-config`, `tsconfig.eslint.json` and `turbo.json` with `"extends": ["//"]` |
| [standard-package-scripts](standard-package-scripts.md) | Standard scripts: `build`, `lint`, `lint:fix`, `typecheck`, `test`, `clean`, plus `dev` in apps and `build:watch` in libraries; tools define `clean`, `typecheck` and their own task, and test with `node --test` |
| [tsup-config-shape](tsup-config-shape.md) | `defineConfig((options) => ({ …, clean, sourcemap, target: 'node26', ...options }))`; apps CJS only, libraries CJS + ESM with `dts` |
| [declare-env-vars-in-turbo-json](declare-env-vars-in-turbo-json.md) | Declare runtime env vars in the package's `turbo.json` `env` |
| [env-var-and-client-global-names](env-var-and-client-global-names.md) | Env vars are `UPPER_SNAKE`; client-side globals are `__X__` defines |
| [tools-run-typescript-directly](tools-run-typescript-directly.md) | Tools run `node src/run.ts`, import with `.ts` and `node:`, parse args with `parseArgs`, write to `_generated/` |
| [vitest-default-config](vitest-default-config.md) | Apps and packages test with Vitest's defaults; a `vitest.config.ts` holds only what a package needs |
