---
id: standard-package-config-files
title: Give each package the standard config files
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/*/oxlint.config.ts", "packages/*/oxlint.config.ts", "apps/*/tsconfig*.json", "packages/*/tsconfig*.json", "apps/*/turbo.json", "packages/*/turbo.json", "tools/*/turbo.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/oxlint.config.ts"
  - "packages/*/oxlint.config.ts"
  - "apps/*/tsconfig*.json"
  - "packages/*/tsconfig*.json"
  - "apps/*/turbo.json"
  - "packages/*/turbo.json"
  - "tools/*/turbo.json"
---

# Give each package the standard config files

## Rule

Each package has `oxlint.config.ts` extending the `@repo/oxlint-config` exports, `tsconfig.json`
extending `@repo/typescript-config/{base|react-app}.json`, and `turbo.json` with `"extends": ["//"]`.
No `tsconfig.eslint.json`: type-aware oxlint also lints files outside the `tsconfig.json` `include`.
`ignorePatterns` are not inherited through `extends`: each `oxlint.config.ts` lists its own (`dist`).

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
// apps/api/oxlint.config.ts
import { tsConfig } from '@repo/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [tsConfig],
  ignorePatterns: ['dist'],
});
```

## Enforcement

### Automated

- Linter rule: `none`: missing files and `extends` are not checked

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/oxlint.config.ts`,
`packages/*/oxlint.config.ts`, `apps/*/tsconfig*.json`, `packages/*/tsconfig*.json`,
`apps/*/turbo.json`, `packages/*/turbo.json` or `tools/*/turbo.json`, check for:

- [ ] A new app or package missing one of `oxlint.config.ts`, `tsconfig.json`, `turbo.json`, or
      adding a `tsconfig.eslint.json`
- [ ] A `tsconfig.json` that does not extend `@repo/typescript-config/base.json` or `react-app.json`
- [ ] An `oxlint.config.ts` that does not `extends` the `@repo/oxlint-config` exports, or that does not ignore
      its build output (`ignorePatterns: ['dist']`)
- [ ] A package `turbo.json` without `"extends": ["//"]`
- [ ] Do not flag `tools/*` (no oxlint, standalone tsconfig), nor the config-only
      `packages/config-typescript`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                      |
| -------- | ---------- | -------------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                        |
| Standard | 2026-12-27 | `oxlint.config.ts` replaces `eslint.config.mjs` and `tsconfig.eslint.json` |
