---
id: handler-error-to-status
title: Map handler errors to 400 or 500 from an unknown catch
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
---

# Map handler errors to 400 or 500 from an unknown catch

## Rule

In handlers, write `catch (error: unknown)`, narrow with `error instanceof Error`, map known
messages (`'Invalid content'`) to `400`, and default to `500`.

## Rationale

Every handler uses the same shape: validation errors thrown by the `asX` helpers become client
errors, everything else is a server error, and `unknown` forces the narrowing before reading
`error.message`.

## Examples

### Bad

```typescript
} catch (error: any) {
  console.error(error.message);
  res.status(500).json({ error: error.message }); // invalid input also returns 500
}
```

### Good

```typescript
// apps/api/src/surveyResults/create.ts
} catch (error: unknown) {
  if (error instanceof Error) {
    console.error(error.message);

    if (error.message === 'Invalid content') {
      res.sendStatus(400);
      return;
    }
  }

  res.sendStatus(500);
  return;
}
```

## Enforcement

### Automated

- Linter rule: `none`: no rule requires typing `catch` clauses as `unknown`, and status mapping is not lintable

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts`, check for:

- [ ] `catch (error)` or `catch (error: any)` in a handler instead of `catch (error: unknown)`
- [ ] `error.message` read without `instanceof Error` narrowing
- [ ] Validation errors (`'Invalid content'`, `'Invalid request body'`) answered with 500, or unknown errors answered with anything but 500
- [ ] Do not flag data functions, which follow their own error rule

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
