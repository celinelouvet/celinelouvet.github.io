---
id: boolean-name-prefixes
title: Use the is prefix only for guards and functions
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

# Use the is prefix only for guards and functions

## Rule

Boolean data fields have no `is` prefix (`coming`, `availableForCfp`). Type guards and environment checks use it (`isColorMode()`, `isBrowser`).

## Rationale

Data fields read as adjectives on the entity (`talk.coming`), while `is` marks something computed or a type guard.

## Examples

### Bad

```typescript
export interface TalkSubject {
  isAvailableForCfp: boolean;
  // …
}
export function colorMode(value: string): value is ColorMode { /* … */ }
```

### Good

```typescript
// apps/website/src/data/models.ts
export interface TalkSubject {
  availableForCfp: boolean;
  // …

// apps/website/src/components/features/header/colorModeMenu/colorModes.tsx
export function isColorMode(value: string): value is ColorMode {

// apps/website/src/lib/ssr.ts
export const isBrowser: boolean = typeof window !== 'undefined';
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks boolean names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new boolean data field (model, data file, zod schema) with an `is` prefix
- [ ] A new type guard or environment check without the `is` prefix
- [ ] Do not flag component props such as `isLast`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
