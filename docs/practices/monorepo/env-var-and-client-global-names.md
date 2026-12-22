---
id: env-var-and-client-global-names
title: Name env vars UPPER_SNAKE and client globals __X__
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/*/turbo.json", "packages/*/turbo.json", "apps/website/vite.config.mts", "apps/website/src/vite-env.d.ts", "apps/*/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/turbo.json"
  - "packages/*/turbo.json"
  - "apps/website/vite.config.mts"
  - "apps/website/src/vite-env.d.ts"
  - "apps/*/src/**/*.ts"
---

# Name env vars UPPER_SNAKE and client globals __X__

## Rule

Env vars are `UPPER_SNAKE` (`VERSION_NAME`, `VITE_API_BASE_URL`). Values exposed to browser code are
Vite `define` globals named `__X__` (`__API_BASE_URL__`, `__DEV__`), declared in
`apps/website/src/vite-env.d.ts`. Datastore kinds are PascalCase (`SurveyResults`, `Tracking`).

## Rationale

`UPPER_SNAKE` is the shell convention for env vars. The `__X__` form makes compile-time replacements
stand out from ordinary identifiers, and the browser code never reads `process.env` or
`import.meta.env` directly.

## Examples

### Bad

```typescript
// illustrative
const apiUrl = import.meta.env.VITE_API_BASE_URL;
const versionName = process.env.versionName;
```

### Good

```typescript
// apps/website/vite.config.mts
define: {
  __API_BASE_URL__: JSON.stringify(env.VITE_API_BASE_URL),
  __DEV__: mode === 'development',
},
```

## Enforcement

### Automated

- Linter rule: `none`: naming of env vars and defines is not checked

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/turbo.json`, `packages/*/turbo.json`,
`apps/website/vite.config.mts`, `apps/website/src/vite-env.d.ts` or `apps/*/src/**/*.ts`, check for:

- [ ] An env var name that is not `UPPER_SNAKE`
- [ ] A Vite `define` key not of the form `__X__`, or one missing its `declare const` in
      `apps/website/src/vite-env.d.ts`
- [ ] Browser code under `apps/website/src` reading `import.meta.env` or `process.env` instead of a
      `__X__` global

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
