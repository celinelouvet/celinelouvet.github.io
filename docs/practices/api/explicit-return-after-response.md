---
id: explicit-return-after-response
title: Add an explicit return after every response
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Add an explicit return after every response

## Rule

Follow every `res.sendStatus(…)` / `res.status(…).json(…)` in a handler with `return;`.

## Rationale

Without the `return`, the handler keeps running and can try to send a second response (for example
falling through from the 400 branch to the 500 one).

## Examples

### Bad

```typescript
if (error.message === 'Invalid content') {
  res.sendStatus(400);
}
res.sendStatus(500); // also runs after the 400
```

### Good

```typescript
// apps/api/src/surveyResults/create.ts
if (error.message === 'Invalid content') {
  res.sendStatus(400);
  return;
}
// …
res.sendStatus(500);
return;
```

## Enforcement

### Automated

- Linter rule: `none`: no rule requires `return` after an Express response

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] A `res.sendStatus`, `res.status(…).json` or `res.send` call in an `APIHandler` not immediately followed by `return;`
- [ ] Do not flag the `GET /test` health route callback in `server.ts`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
