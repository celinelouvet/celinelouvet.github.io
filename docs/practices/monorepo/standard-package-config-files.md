---
id: standard-package-config-files
title: Give each package the standard config files
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/*/eslint.config.mjs", "packages/*/eslint.config.mjs", "apps/*/tsconfig*.json", "packages/*/tsconfig*.json", "apps/*/turbo.json", "packages/*/turbo.json", "tools/*/turbo.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/eslint.config.mjs"
  - "packages/*/eslint.config.mjs"
  - "apps/*/tsconfig*.json"
  - "packages/*/tsconfig*.json"
  - "apps/*/turbo.json"
  - "packages/*/turbo.json"
  - "tools/*/turbo.json"
---

# Give each package the standard config files

## Rule

Each package has `eslint.config.mjs` importing `@repo/eslint-config`, `tsconfig.json` extending
`@repo/typescript-config/{base|react-app}.json`, `tsconfig.eslint.json`, and `turbo.json` with
`"extends": ["//"]`.

## Rationale

Lint rules, compiler options and Turbo task definitions live once in the shared configs and the root
`turbo.json`; packages only add what differs, so a rule change applies everywhere.

## Examples

### Bad

```json
// apps/foo/tsconfig.json (illustrative): options copied instead of extended
{
  "compilerOptions": { "strict": true, "moduleResolution": "bundler", "outDir": "./dist" }
}
```

### Good

```json
// apps/api/tsconfig.json
{
  "extends": "@repo/typescript-config/base.json",
  "compilerOptions": { "lib": ["ES2022"], "outDir": "./dist" },
  // …
}
// apps/api/turbo.json
{ "extends": ["//"], "tasks": { "build": { "outputs": ["dist/**"] } /* … */ } }
```

```typescript
// apps/api/eslint.config.mjs
import { tsConfig } from '@repo/eslint-config';
import tseslint from 'typescript-eslint';

export default tseslint.config(tsConfig /* , … */);
```

## Enforcement

### Automated

- Linter rule: `none`: missing files and `extends` are not checked

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/eslint.config.mjs`,
`packages/*/eslint.config.mjs`, `apps/*/tsconfig*.json`, `packages/*/tsconfig*.json`,
`apps/*/turbo.json`, `packages/*/turbo.json` or `tools/*/turbo.json`, check for:

- [ ] A new app or package missing one of `eslint.config.mjs`, `tsconfig.json`, `tsconfig.eslint.json`,
      `turbo.json`
- [ ] A `tsconfig.json` that does not extend `@repo/typescript-config/base.json` or `react-app.json`
- [ ] An `eslint.config.mjs` that does not build on `@repo/eslint-config` exports
- [ ] A package `turbo.json` without `"extends": ["//"]`
- [ ] Do not flag `tools/*` (no ESLint, standalone tsconfig), nor the config-only
      `packages/config-typescript` and `packages/jest-presets`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
