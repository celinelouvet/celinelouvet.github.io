---
id: models-barrel-reexport
title: Re-export everything from the @repo/models index
stage: standard
applies_to: [typescript]
file_patterns: ["packages/models/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "packages/models/src/**/*.ts"
---

# Re-export everything from the @repo/models index

## Rule

Re-export every model file from `packages/models/src/index.ts`, using `export type *` for files that
only export types.

## Rationale

Consumers import from `@repo/models` only; `export type *` keeps type-only files out of the runtime
bundle.

## Examples

### Bad

```typescript
// packages/models/src/index.ts
export * from './SurveyPoll'; // type-only file
export * from './SurveyResults';
// SurveyState.ts missing
```

### Good

```typescript
// packages/models/src/index.ts
export type * from './SurveyPoll';
export * from './SurveyResults';
export * from './SurveyState';
```

## Enforcement

### Automated

- Linter rule: `none`: missing re-exports are not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `packages/models/src/**/*.ts`, check for:

- [ ] A new model file not re-exported from `packages/models/src/index.ts`
- [ ] `export *` for a file that only exports types (use `export type *`)
- [ ] `export type *` for a file that exports runtime values (`asX` helpers, enums)
- [ ] Consumers importing from a deep path (`@repo/models/src/…`) instead of `@repo/models`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
