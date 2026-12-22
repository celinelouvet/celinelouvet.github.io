---
id: data-function-error-handling
title: Rethrow on failed writes, return an empty list on failed reads
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Rethrow on failed writes, return an empty list on failed reads

## Rule

In data functions, a failed write logs the error and throws a generic `Error('Error creating …')`;
a failed read logs the error and returns `[]`.

## Rationale

All data functions in `apps/api/src/surveyResults` follow this split: a failed write must reach the
handler so it answers 500, while a failed read degrades to an empty result instead of breaking the
page. The generic message keeps Datastore details out of the handler.

## Examples

### Bad

```typescript
} catch (error) {
  throw error; // write: no log, raw Datastore error leaks to the handler
}

} catch (error) {
  console.error(error);
  throw error; // read: should return []
}
```

### Good

```typescript
// apps/api/src/surveyResults/create.ts
} catch (error) {
  console.error(`[${KIND}] Error creating result for surveyId "${surveyId}"`, { error });
  throw new Error('Error creating survey result');
}

// apps/api/src/surveyResults/listAll.ts
} catch (error) {
  console.error(`[${KIND}] Error listing all survey results`, { error });
  return [];
}
```

## Enforcement

### Automated

- Linter rule: `none`: depends on whether the function reads or writes

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] A write data function (save, update, delete) that swallows the error or rethrows the original Datastore error
- [ ] A read data function that throws instead of returning `[]`
- [ ] A `catch` in a data function that does not log with `console.error`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
