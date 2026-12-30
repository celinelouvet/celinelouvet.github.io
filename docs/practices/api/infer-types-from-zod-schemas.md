---
id: infer-types-from-zod-schemas
title: Derive types from zod schemas with z.infer
stage: standard
applies_to: [typescript]
file_patterns: ["packages/models/src/**/*.ts", "apps/api/src/**/*.ts", "apps/website/server/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "packages/models/src/**/*.ts"
  - "apps/api/src/**/*.ts"
  - "apps/website/server/**/*.ts"
---

# Derive types from zod schemas with z.infer

## Rule

Derive types with `type X = z.infer<typeof xSchema>`; never hand-write a type that duplicates a
schema.

## Rationale

The type and the runtime validation cannot drift apart when one is derived from the other.

## Examples

### Bad

```typescript
const surveySchema = z.object({ surveyId: z.string(), title: z.string() /* … */ });

export interface SurveyResult {
  surveyId: string;
  title: string;
  // … duplicated by hand
}
```

### Good

```typescript
// packages/models/src/SurveyResults.ts
const surveySchema = z.object({
  surveyId: z.string(),
  title: z.string(),
  values: z.record(z.string(), z.enum(['yes', 'no']).or(z.string())),
});
export type SurveyResult = z.infer<typeof surveySchema>;
```

## Enforcement

### Automated

- Linter rule: `none`: duplicated shapes are not detectable by oxlint

### AI Review Instructions

When reviewing a PR that touches files matching `packages/models/src/**/*.ts`, `apps/api/src/**/*.ts` or `apps/website/server/**/*.ts`, check for:

- [ ] A `type` or `interface` whose fields mirror an existing zod schema
- [ ] A schema without a matching `z.infer` type when its type is used elsewhere
- [ ] Do not flag `RawX` types describing untyped Datastore rows that have no schema

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
