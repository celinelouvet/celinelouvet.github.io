---
id: standard-package-scripts
title: Provide the standard package scripts
stage: standard
applies_to: [json]
file_patterns: ["apps/*/package.json", "packages/*/package.json", "tools/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "tools/*/package.json"
---

# Provide the standard package scripts

## Rule

Each package defines `build`, `lint` (`oxlint --type-aware`), `lint:fix` (`oxlint --type-aware --fix`),
`typecheck` (`tsc --noEmit`), `test` (`vitest run --passWithNoTests`) and `clean`
(`rm -rf dist && rm -rf .turbo`). Apps (`apps/*`) also define `dev`; libraries (`packages/*`) define
`build:watch` (`tsup --watch`) instead, run by hand while editing them. Config-only packages
(`packages/config-oxlint`, `packages/config-typescript`) ship their sources and have no `build`;
`config-oxlint` cleans with `rm -rf .turbo`.

Tools (`tools/*`) define `clean`, `typecheck` (`tsc --noEmit`), their own task (`slides`, `resume`,
`check`…) and, when they have tests, `test` as `node --test 'src/**/*.test.ts'`: tools run TypeScript
directly, so they test with Node's runner, not Vitest.

## Rationale

The root scripts run `turbo run <task>` across all workspaces, so every package must expose the same
script names with the same meaning for `pnpm run lint`, `typecheck` or `test` to cover the whole repo.

`pnpm run dev` builds the libraries once (`dev` depends on `^build` in `turbo.json`), then starts the
apps. A library `dev` would start with them and empty its `dist` while the apps load it.

## Examples

### Bad

```json
// illustrative
"scripts": {
  "compile": "tsup",
  "check": "tsc",
  "oxlint": "oxlint src"
}
```

### Good

```json
// packages/models/package.json
"scripts": {
  "build": "tsup",
  "build:watch": "tsup --watch",
  "lint": "oxlint --type-aware",
  "lint:fix": "oxlint --type-aware --fix",
  "typecheck": "tsc --noEmit",
  "test": "vitest run --passWithNoTests",
  "clean": "rm -rf dist && rm -rf .turbo"
}
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json` or
`tools/*/package.json`, check for:

- [ ] A new package missing one of the standard scripts, or using a different name for the same task
- [ ] A library (`packages/*`) with a `dev` script, or an app (`apps/*`) without one
- [ ] `typecheck` that emits files, `test` without `--passWithNoTests`, or a `clean` that does not
      remove `dist` and `.turbo`
- [ ] A tool missing `typecheck`, or with a `test` script using Vitest instead of
      `node --test 'src/**/*.test.ts'`
- [ ] Do not flag extra scripts (`start`, `storybook`, `build:*`), nor `tools/*` missing `build`, `dev`, `lint` and `lint:fix`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                 |
| -------- | ---------- | --------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                   |
| Standard | 2026-12-27 | `lint` runs oxlint (type-aware); config-only packages have no `build` |
| Standard | 2026-12-28 | `config-oxlint` tests with Vitest                                     |
