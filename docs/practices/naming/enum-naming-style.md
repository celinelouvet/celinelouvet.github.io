---
id: enum-naming-style
title: Keep enums in models; use string unions in the website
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

# Keep enums in models; use string unions in the website

## Rule

Declare enums only in `@repo/models`, with PascalCase members whose string value is the member name (`SurveyState.NotStarted = 'NotStarted'`). In the website, use string-literal unions (`type ColorMode = 'light' | 'dark' | 'system'`).

## Rationale

Matching string values keep stored and logged values readable. The website code prefers unions, which need no import to use a value.

## Examples

### Bad

```typescript
export enum SurveyState {
  NotStarted = 0,
  InProgress = 1,
}
```

### Good

```typescript
// packages/models/src/SurveyState.ts
export enum SurveyState {
  NotStarted = 'NotStarted',
  InProgress = 'InProgress',
  // …
}

// apps/website/src/components/features/header/colorModeMenu/colorModes.tsx
export type ColorMode = 'light' | 'dark' | 'system';
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks enum style

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new enum outside `packages/models`
- [ ] An enum member not PascalCase or whose value differs from its name
- [ ] Do not flag the existing website enums `ViewTypes` and `SlideContentTypes` (camelCase members) unless the PR adds a new enum

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
