---
id: port-default-with-nullish-coalescing
title: Read the port with process.env.PORT ?? 5001
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/index.ts", "apps/website/server/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: typescript/prefer-nullish-coalescing
paths:
  - "apps/api/src/index.ts"
  - "apps/website/server/**/*.ts"
---

# Read the port with process.env.PORT ?? 5001

## Rule

Read the server port with `process.env.PORT ?? 5001` (`??`, not `||`).

## Rationale

`??` falls back only when `PORT` is `undefined`; `||` also treats an empty string as absent. Both
servers (`apps/website/server/index.ts`, `apps/api/src/index.ts`) use `??`, and oxlint's
`typescript/prefer-nullish-coalescing` reports `||` here.

## Examples

### Bad

```typescript
const port = process.env.PORT || 5001;
```

### Good

```typescript
// apps/website/server/index.ts
const port = process.env.PORT ?? 5001;
```

## Enforcement

### Automated

- Linter rule: `typescript/prefer-nullish-coalescing` (error), in
  `packages/config-oxlint/src/typeChecked.config.ts`. The lint-on-edit hook
  (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/index.ts` or `apps/website/server/**/*.ts`, check for:

- [ ] `process.env.PORT || …`: suggest `process.env.PORT ?? 5001`
- [ ] A default port other than `5001`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                        |
| -------- | ---------- | ---------------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                          |
| Standard | 2026-12-28 | Enforced by `typescript/prefer-nullish-coalescing`; api server moved to `??` |
