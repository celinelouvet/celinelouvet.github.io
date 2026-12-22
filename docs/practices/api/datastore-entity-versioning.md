---
id: datastore-entity-versioning
title: Give every Datastore entity id, timestamp and version, and filter queries by version
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Give every Datastore entity id, timestamp and version, and filter queries by version

## Rule

Every saved entity has `id` (a uuid, also used as the key), `timestamp` (`new Date().toISOString()`)
and `version: process.env.VERSION_NAME`; every query filters on `version`.

## Rationale

Each deployed branch keeps its own data.

## Examples

### Bad

```typescript
const query = datastore
  .createQuery(KIND)
  .filter(new PropertyFilter('surveyId', '=', surveyId)); // reads every branch's data
```

### Good

```typescript
// apps/api/src/surveyResults/listBySurveyId.ts
const query = datastore
  .createQuery(KIND)
  .filter(
    and([
      new PropertyFilter('version', '=', process.env.VERSION_NAME),
      new PropertyFilter('surveyId', '=', surveyId),
    ]),
  );
```

```typescript
// apps/api/src/surveyResults/create.ts
const id = uuid();
const key = datastore.key([KIND, id]);

const surveyResult = {
  key,
  data: {
    id,
    // … surveyId, title, values
    timestamp: new Date().toISOString(),
    version: process.env.VERSION_NAME,
  },
};
```

## Enforcement

### Automated

- Linter rule: `none`: Datastore calls are not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] `datastore.save` data missing `id`, `timestamp` or `version: process.env.VERSION_NAME`
- [ ] A key not built from the uuid `id` (`datastore.key([KIND, id])`)
- [ ] `datastore.createQuery(…)` without a `version` filter
- [ ] Updates that overwrite `version` or `timestamp` with other values

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
