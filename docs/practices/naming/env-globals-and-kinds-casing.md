---
id: env-globals-and-kinds-casing
title: Case env vars, client globals and Datastore kinds
stage: standard
applies_to: [typescript]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
---

# Case env vars, client globals and Datastore kinds

## Rule

- Env vars are UPPER_SNAKE (`VERSION_NAME`).
- Client globals injected at build time are `__X__` (`__API_BASE_URL__`, `__DEV__`).
- Datastore kinds are PascalCase (`SurveyResults`, `Tracking`).

## Rationale

Every existing env var, global and kind follows this, so each is recognisable on sight: `__X__` marks a build-time replacement, PascalCase kinds read like the entity types they store.

## Examples

### Bad

```typescript
process.env.versionName
declare const apiBaseUrl: string;
const kind = 'tracking';
```

### Good

```typescript
// apps/api/src/logger.ts
const kind = 'Tracking';
// …
version: process.env.VERSION_NAME,

// apps/website/src/vite-env.d.ts
declare const __API_BASE_URL__: string;
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks these names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx`, check for:

- [ ] A new env var not in UPPER_SNAKE
- [ ] A new build-time client global not written `__X__`
- [ ] A new Datastore kind not in PascalCase

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
