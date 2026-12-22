---
id: one-file-per-api-operation
title: Write one file per API operation
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Write one file per API operation

## Rule

Each operation lives in its own file (`create.ts`, `listAll.ts`…) holding a private data function
(`create`, `listAll`…) and an exported handler typed `APIHandler` from `apps/api/src/type.ts`.

## Rationale

Every operation in `apps/api/src/surveyResults` follows this split: the handler deals with HTTP
(parsing, status codes) and the data function with Datastore, and `APIHandler` keeps handler
signatures identical.

## Examples

### Bad

```typescript
// apps/api/src/surveyResults/handlers.ts
export const createSurveyResult = async (req: Request, res: Response) => {
  const datastore = new Datastore(); // data access mixed into the handler
  // …
};
export const listAllSurveyResults = async (req: Request, res: Response) => { /* … */ };
```

### Good

```typescript
// apps/api/src/surveyResults/create.ts
import type { APIHandler } from '../type';

const create = async ({ surveyId, title, values }: SurveyResult) => {
  // … Datastore access
};

export const createSurveyResult: APIHandler = async (req, res) => {
  const body = asSurveyResult(req.body);
  await create(body);
  // …
};
```

## Enforcement

### Automated

- Linter rule: `none`: file layout is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] Several operations' handlers in one file
- [ ] Datastore access written directly inside a handler instead of a private data function
- [ ] Handlers typed inline `(req: Request, res: Response)` instead of `APIHandler`
- [ ] The data function exported from the operation file

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
