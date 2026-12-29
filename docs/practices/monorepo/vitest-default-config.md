---
id: vitest-default-config
title: Configure Vitest only for what a package needs
stage: standard
applies_to: [ts, json]
file_patterns: ["apps/*/package.json", "packages/*/package.json", "apps/*/vitest.config.*", "packages/*/vitest.config.*"]
created: 2026-12-24
enforcement: review
lint: none
paths:
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "apps/*/vitest.config.*"
  - "packages/*/vitest.config.*"
---

# Configure Vitest only for what a package needs

## Rule

Apps and packages test with Vitest, declared as an exact `vitest` devDependency. Rely on its defaults;
add a `vitest.config.ts` only for a setting the package needs, and keep it to that setting. The
website has none: Vitest reads its `vite.config.mts`, so tests resolve `src/...` like the app.

## Rationale

Vitest runs TypeScript and finds `*.test.ts` files without configuration, and reuses the Vite config
where there is one. A config file then shows only what differs from the defaults.

## Examples

### Bad

```typescript
// illustrative: restates Vitest's defaults
export default defineConfig({
  test: {
    include: ['**/*.test.ts'],
    environment: 'node',
    globals: false,
  },
});
```

### Good

```typescript
// apps/api/vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globalSetup: ['./vitest.globalSetup.ts'],
    setupFiles: ['./vitest.setup.ts'],
  },
});
```

## Enforcement

### Automated

- Linter rule: `none`: Vitest configuration is not checked

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json`,
`apps/*/vitest.config.*` or `packages/*/vitest.config.*`, check for:

- [ ] A test runner other than Vitest in an app or package (`tools/*` use `node --test`)
- [ ] A `vitest.config.*` setting that repeats a Vitest default, or a `vitest.config.*` in the website
- [ ] Test globals (`globals: true`) instead of importing `describe`, `it` and `expect` from `vitest`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                          |
| -------- | ---------- | ------------------------------ |
| Standard | 2026-12-24 | Replaces `jest-shared-presets` |
