---
id: type-name-suffixes
title: Name types with the house suffixes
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

# Name types with the house suffixes

## Rule

Name types: `XProps` (component props), `XVariantProps` (recipe variant props), `XParts` (compound component type), `UseXProps` (hook params), `XInput` (function inputs), `RawX` (untyped Datastore rows).

## Rationale

All existing types follow these suffixes, so a type's role is clear at the import site and props, hook params and raw rows never collide with the domain type `X`.

## Examples

### Bad

```typescript
interface Props { title?: string }
interface LanguageHookParams { /* … */ }
interface SurveyResultRow { id: string; /* … */ }
```

### Good

```typescript
// apps/website/src/components/core/feedback/failure/Failure.tsx
interface FailureVariantProps extends SlotRecipeProps<'failure'> {
  title?: string;
}
interface FailureProps /* … */

// apps/api/src/surveyResults/updateSurveyId.ts
interface UpdateInput {
  oldSurveyId: string;
  newSurveyId: string;
}
interface RawSurveyResult {
  id: string;
// …
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks type names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new props, variant props, compound parts, hook params, input or raw-row type not using its suffix
- [ ] Do not flag `apps/website/src/components/ui` (vendored)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
