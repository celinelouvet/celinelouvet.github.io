---
id: tagged-console-logging
title: Log with a [TAG] prefix, a context object and quoted ids
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts", "apps/website/server/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
  - "apps/website/server/**/*.ts"
---

# Log with a [TAG] prefix, a context object and quoted ids

## Rule

Log with `console.log` / `console.error`, a `[TAG]` prefix (e.g. `[${KIND}]`) and a context object
(`{ error }`). Log before and after an action ("Creating…" / "Created…"), and quote interpolated ids
(`surveyId "${surveyId}"`).

## Rationale

The prefix makes server logs filterable by feature, the before/after pair shows where an action
stopped, and quotes reveal empty or whitespace ids.

## Examples

### Bad

```typescript
console.log('create ' + surveyId);
await datastore.save(surveyResult);
// …
console.error(error);
```

### Good

```typescript
// apps/api/src/surveyResults/create.ts
console.log(`[${KIND}] Create result for surveyId "${surveyId}"`);
// …
await datastore.save(surveyResult);

console.log(`[${KIND}] Created result for surveyId "${surveyId}"`);
// …
console.error(
  `[${KIND}] Error creating result for surveyId "${surveyId}"`,
  { error },
);
```

## Enforcement

### Automated

- Linter rule: `none`: message format is not lintable

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts` or `apps/website/server/**/*.ts`, check for:

- [ ] Log messages without a `[TAG]` prefix
- [ ] Errors logged by string concatenation instead of a context object (`{ error }`)
- [ ] A write action without a log before and after it
- [ ] Interpolated ids without quotes
- [ ] Do not flag the existing untagged logs in `apps/api/src/logger.ts` and the `listen` callbacks unless the PR changes them

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
