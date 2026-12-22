---
id: validate-with-shared-zod-models
title: Validate untrusted data with asX helpers from @repo/models
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts", "apps/website/server/**/*.ts", "apps/website/src/**/*.ts", "apps/website/src/**/*.tsx", "packages/models/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
  - "apps/website/server/**/*.ts"
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
  - "packages/models/src/**/*.ts"
---

# Validate untrusted data with asX helpers from @repo/models

## Rule

Validate untrusted data (request bodies and params, Datastore rows, API responses) with zod schemas
in `@repo/models`, exposed as `asX(data: unknown): X` helpers that throw `Error('Invalid content')`.
Both the API and the website use them; don't write local schemas or manual `in` checks.

## Rationale

One schema per shape keeps the API and the website in agreement, and the shared error message lets
handlers map validation failures to 400. The manual `in` checks + cast in `updateSurveyId.ts` and
the local schema in `logger.ts` are older variants.

## Examples

### Bad

```typescript
// apps/api/src/surveyResults/updateSurveyId.ts (older variant)
if (
  // …
  typeof req.body !== 'object' ||
  !('oldSurveyId' in req.body) ||
  !('newSurveyId' in req.body)
) {
  // …
}
const body = req.body as UpdateInput;
```

### Good

```typescript
// packages/models/src/SurveyResults.ts
export const asSurveyResult = (data: unknown): SurveyResult => {
  const result = surveySchema.safeParse(data);
  if (!result.success) {
    console.log('Invalid content', result.error);
    throw new Error('Invalid content');
  }
  return result.data;
};

// apps/api/src/surveyResults/create.ts
const body = asSurveyResult(req.body);
```

## Enforcement

### Automated

- Linter rule: `none`: ESLint cannot tell untrusted data from trusted data

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, `apps/website/server/**/*.ts`, `apps/website/src/**/*.{ts,tsx}` or `packages/models/src/**/*.ts`, check for:

- [ ] `req.body`, `req.params`, Datastore results or API responses cast with `as X` or checked with `'key' in obj`
- [ ] A zod schema declared outside `packages/models`
- [ ] A new `asX` helper that does not take `unknown` or does not throw `Error('Invalid content')`
- [ ] Do not flag zod schemas for static website data (`apps/website/src/data`, slide layouts), which are not untrusted input
- [ ] Do not flag `apps/api/src/logger.ts` or `updateSurveyId.ts` unless the PR changes their validation

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
