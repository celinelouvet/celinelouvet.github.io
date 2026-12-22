---
id: port-default-with-nullish-coalescing
title: Read the port with process.env.PORT ?? 5001
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/index.ts", "apps/website/server/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/index.ts"
  - "apps/website/server/**/*.ts"
---

# Read the port with process.env.PORT ?? 5001

## Rule

Read the server port with `process.env.PORT ?? 5001` (`??`, not `||`).

## Rationale

`??` falls back only when `PORT` is `undefined`; `||` also treats an empty string as absent. The
newer server (`apps/website/server/index.ts`) uses `??`; `apps/api/src/index.ts` is the older variant.

## Examples

### Bad

```typescript
// apps/api/src/index.ts (older variant)
const port = process.env.PORT || 5001;
```

### Good

```typescript
// apps/website/server/index.ts
const port = process.env.PORT ?? 5001;
```

## Enforcement

### Automated

- Linter rule: `none`: `@typescript-eslint/prefer-nullish-coalescing` is not enabled

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/index.ts` or `apps/website/server/**/*.ts`, check for:

- [ ] `process.env.PORT || …`: suggest `process.env.PORT ?? 5001`
- [ ] A default port other than `5001`
- [ ] Do not flag the existing `||` in `apps/api/src/index.ts` if the PR does not touch that line

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
