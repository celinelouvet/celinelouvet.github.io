---
id: zod-schema-and-validator-names
title: Name zod schemas xSchema and validators asX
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

# Name zod schemas xSchema and validators asX

## Rule

Name a zod schema camelCase `xSchema`, derive its type as `type X = z.infer<typeof xSchema>`, and name the validator `asX(data: unknown): X`.

## Rationale

The newer `SurveyResults.ts` uses camelCase schemas, which keeps schemas (values) apart from types (PascalCase). The older PascalCase `SurveyPollChoiceSchema` reads like a type.

## Examples

### Bad

```typescript
// packages/models/src/SurveyPoll.ts (older)
const SurveyPollChoiceSchema = z.object({
  text: z.string(),
  // …
});
```

### Good

```typescript
// packages/models/src/SurveyResults.ts
const querySchema = z.object({
  surveyId: z.string(),
  purge: z.any().optional(),
});
export type QueryListBySurveyId = z.infer<typeof querySchema>;

export const asQueryListBySurveyId = (data: unknown): QueryListBySurveyId => {
  // …
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks schema names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new zod schema named in PascalCase or without the `Schema` suffix
- [ ] A type duplicating a schema instead of `z.infer<typeof xSchema>`
- [ ] A validator not named `asX`
- [ ] Do not flag existing PascalCase schemas (`SurveyPoll.ts`, `apps/website/src/components/slide/**/types.ts`) untouched by the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
