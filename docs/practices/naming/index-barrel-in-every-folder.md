---
id: index-barrel-in-every-folder
title: Expose an index.ts barrel in every folder
stage: standard
applies_to: [typescript]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts", "tools/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
  - "tools/**/*.ts"
---

# Expose an index.ts barrel in every folder

## Rule

Every folder has an `index.ts` that re-exports its public API; import from the folder, not from its files.

## Rationale

Barrels give each folder one public entry point, so callers import `src/components/core` rather than deep file paths, and recipes reach the theme through them.

## Examples

### Bad

```typescript
import { Failure } from 'src/components/core/feedback/failure/Failure';
```

### Good

```typescript
// apps/website/src/components/core/feedback/failure/index.ts
export { Failure } from './Failure';
// …
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule requires barrels

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new folder of modules with no `index.ts`
- [ ] An import reaching into another folder's file when the folder has a barrel
- [ ] Do not flag slide-deck `components/` and `stories/` folders, which have no barrel in the current code, nor the root `apps/website/src` folder

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
