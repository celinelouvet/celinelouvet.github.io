---
id: register-routes-in-server
title: Register every route explicitly in server.ts
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Register every route explicitly in server.ts

## Rule

Register every route with `app.get` / `app.post` in `apps/api/src/server.ts`; import the handlers
from the feature folder's `index.ts` barrel.

## Rationale

All endpoints of the API are visible in one file, and feature folders only expose handlers.

## Examples

### Bad

```typescript
// apps/api/src/surveyResults/router.ts
export const surveyRouter = express.Router();
surveyRouter.get('/:surveyId', listSurveyResultsBySurveyId);

// apps/api/src/server.ts
app.use('/survey', surveyRouter);
```

### Good

```typescript
// apps/api/src/surveyResults/index.ts
export { createSurveyResult } from './create';
export { listAllSurveyResults } from './listAll';
// …

// apps/api/src/server.ts
app.get('/survey/:surveyId', listSurveyResultsBySurveyId);
app.get('/survey', listAllSurveyResults);
app.post('/survey', createSurveyResult);
```

## Enforcement

### Automated

- Linter rule: `none`: route registration is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] Routes registered outside `server.ts` (`express.Router()`, `app.use('/path', router)`)
- [ ] Handlers imported in `server.ts` from an operation file (`./surveyResults/create`) instead of the folder barrel (`./surveyResults`)
- [ ] A new handler not exported from its feature folder's `index.ts`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
