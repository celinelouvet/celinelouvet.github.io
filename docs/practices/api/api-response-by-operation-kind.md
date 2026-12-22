---
id: api-response-by-operation-kind
title: Respond to writes with sendStatus and to reads with status(200).json
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Respond to writes with sendStatus and to reads with status(200).json

## Rule

Write handlers respond with `res.sendStatus(code)` (`201`, `200`); read handlers respond with
`res.status(200).json(data)`.

## Rationale

All handlers follow this split: writes return no body, reads return the validated data with an
explicit status.

## Examples

### Bad

```typescript
await create(body);
res.status(201).json({ ok: true }); // write returning a body

res.json(results); // read without an explicit status
```

### Good

```typescript
// apps/api/src/surveyResults/create.ts
await create(body);
res.sendStatus(201);

// apps/api/src/surveyResults/listAll.ts
const results = await listAll();
res.status(200).json(results);
```

## Enforcement

### Automated

- Linter rule: `none`: response shape is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] A write handler (create, update, `POST`) returning a JSON body
- [ ] A read handler using `res.json(…)` / `res.send(…)` without `status(200)`
- [ ] Do not flag the `GET /test` health route in `server.ts`, which uses `res.send`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
