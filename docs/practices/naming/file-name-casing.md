---
id: file-name-casing
title: Case file names by what they export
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

# Case file names by what they export

## Rule

- Component files are PascalCase (`Failure.tsx`).
- Other modules are camelCase (`sections.ts`, `string.ts`).
- API operation files are a camelCase verb (`listAll.ts`, `listBySurveyId.ts`).
- `@repo/models` files are the PascalCase type name (`SurveyResults.ts`).

## Rationale

The file name tells what is inside: a component, a helper module, an API operation or a shared model. All existing files follow this split.

## Examples

### Bad

```text
apps/website/src/components/core/feedback/failure/failure.tsx
apps/api/src/surveyResults/SurveyResultsList.ts
packages/models/src/surveyResults.ts
```

### Good

```text
# from the repo
apps/website/src/components/core/feedback/failure/Failure.tsx
apps/website/src/components/features/header/sections.ts
apps/api/src/surveyResults/listBySurveyId.ts
packages/models/src/SurveyResults.ts
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks file names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new component file whose name is not PascalCase
- [ ] A new non-component module whose name is not camelCase
- [ ] A new API operation file not named as a camelCase verb (`create.ts`, `listAll.ts`)
- [ ] A new `@repo/models` file not named after the PascalCase type it defines
- [ ] Do not flag files in `apps/website/src/components/ui` (vendored) or existing kebab-case theme config files (`semantic-tokens.config.ts`) untouched by the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
