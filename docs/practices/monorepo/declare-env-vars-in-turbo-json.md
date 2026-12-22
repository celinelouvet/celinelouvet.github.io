---
id: declare-env-vars-in-turbo-json
title: Declare runtime env vars in the package's turbo.json
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/*/turbo.json", "packages/*/turbo.json", "apps/*/src/**/*.ts", "packages/*/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/turbo.json"
  - "packages/*/turbo.json"
  - "apps/*/src/**/*.ts"
  - "packages/*/src/**/*.ts"
---

# Declare runtime env vars in the package's turbo.json

## Rule

List every env var a package reads at runtime in the `env` of the matching tasks in that package's
`turbo.json`.

## Rationale

Turbo includes declared env vars in the task hash, so a different value invalidates the cache instead
of replaying an output built with the old one. Declaring them per package keeps the list next to the
code that reads them.

## Examples

### Bad

```typescript
// apps/api/src/logger.ts, with VERSION_NAME missing from apps/api/turbo.json (illustrative)
version: process.env.VERSION_NAME,
```

### Good

```json
// apps/api/turbo.json
{
  "extends": ["//"],
  "tasks": {
    "dev": { "env": ["VERSION_NAME"] },
    "start": { "env": ["VERSION_NAME"] },
    // …
  }
}
```

## Enforcement

### Automated

- Linter rule: `none`: `eslint-config-turbo` is a dependency of `@repo/eslint-config` but its
  `turbo/no-undeclared-env-vars` rule is not enabled

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/turbo.json`, `packages/*/turbo.json`,
`apps/*/src/**/*.ts` or `packages/*/src/**/*.ts`, check for:

- [ ] A new `process.env.X` read whose `X` is not in the `env` of the package's `turbo.json` tasks
- [ ] An env var declared only in the root `turbo.json` instead of the package's
- [ ] Do not flag existing undeclared reads (`PORT` in `apps/api/src/index.ts` and
      `apps/website/server/index.ts`) unless the PR touches them

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
