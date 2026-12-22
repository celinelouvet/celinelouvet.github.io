---
id: standard-package-scripts
title: Provide the standard package scripts
stage: standard
applies_to: [json]
file_patterns: ["apps/*/package.json", "packages/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/package.json"
  - "packages/*/package.json"
---

# Provide the standard package scripts

## Rule

Each package defines `build`, `dev`, `lint` (`eslint .`), `lint:fix` (`eslint . --fix`), `typecheck`
(`tsc --noEmit`), `test` (`jest --passWithNoTests`) and `clean` (`rm -rf dist && rm -rf .turbo`).

## Rationale

The root scripts run `turbo run <task>` across all workspaces, so every package must expose the same
script names with the same meaning for `npm run lint`, `typecheck` or `test` to cover the whole repo.

## Examples

### Bad

```json
// illustrative
"scripts": {
  "compile": "tsup",
  "check": "tsc",
  "eslint": "eslint src"
}
```

### Good

```json
// packages/models/package.json
"scripts": {
  "build": "tsup",
  "dev": "tsup --watch",
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "typecheck": "tsc --noEmit",
  "test": "jest --passWithNoTests",
  "clean": "rm -rf dist && rm -rf .turbo"
}
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json` or `packages/*/package.json`,
check for:

- [ ] A new package missing one of the standard scripts, or using a different name for the same task
- [ ] `typecheck` that emits files, `test` without `--passWithNoTests`, or a `clean` that does not
      remove `dist` and `.turbo`
- [ ] Do not flag extra scripts (`start`, `storybook`, `build:*`), extra Jest flags such as
      `--detectOpenHandles`, nor `tools/*` (they expose `clean` plus their own task)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
