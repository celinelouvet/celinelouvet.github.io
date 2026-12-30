---
id: hook-file-naming
title: Name hook files useX.hook.ts and re-export them by name
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/hooks/**/*.ts", "apps/website/src/components/**/use*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/hooks/**/*.ts"
  - "apps/website/src/components/**/use*.ts"
---

# Name hook files useX.hook.ts and re-export them by name

## Rule

Name hook files `useX.hook.ts`. App-wide hooks live in `apps/website/src/hooks` and are re-exported
by name from `hooks/index.ts`; a hook owned by a feature lives in that feature's folder and is
exported from its `index.ts`.

## Rationale

The `.hook.ts` suffix marks hooks the same way `.recipe.ts` and `.stories.tsx` mark other file kinds;
`useQuestionResults.ts` was the last hook without it.

## Examples

### Bad

```text
# apps/website/src/components/core/survey/surveyResults, before 2026-12-29
surveyResults/
├── useColorModeToken.hook.ts
└── useQuestionResults.ts
```

### Good

```typescript
// apps/website/src/hooks/index.ts
export { useApi } from './useApi.hook';
export { useGroupByConventions } from './useGroupByConventions.hook';
export { useHeadingSize } from './useHeadingSize.hook';
export { useLogger } from './useLogger.hook';
// …
```

## Enforcement

### Automated

- Linter rule: `none`: file names are not checked by oxlint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/hooks/**/*.ts` or
`apps/website/src/components/**/use*.ts`, check for:

- [ ] A hook file without the `.hook.ts` suffix
- [ ] A new hook in `src/hooks` missing from `hooks/index.ts`, or re-exported with `export *`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
