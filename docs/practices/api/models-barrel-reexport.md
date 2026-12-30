---
id: models-barrel-reexport
title: Re-export from the @repo/models index what consumers use
stage: standard
applies_to: [typescript]
file_patterns: ["packages/models/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: typescript/consistent-type-exports
paths:
  - "packages/models/src/**/*.ts"
---

# Re-export from the @repo/models index what consumers use

## Rule

Re-export from `packages/models/src/index.ts` what api and website use, and nothing else. Use
`export type *` or `export type { … }` when they only need a file's types.

## Rationale

`index.ts` is the package's only entry point (the `exports` field of `package.json` and the tsup
`entryPoints`), so consumers import from `@repo/models` only. A model file stays out of the runtime
bundle only if no exported value imports it: a schema shared between model files lives in its own
file, so that importing it doesn't pull in the other schemas.

## Examples

### Bad

```typescript
// packages/models/src/SurveyResults.ts
import { ChoiceValueSchema } from './SurveyPoll'; // bundles every SurveyPoll schema
```

### Good

```typescript
// packages/models/src/index.ts
export type * from './ChoiceValue';
export type * from './SurveyPoll';
export * from './SurveyResults';
export * from './SurveyState';

// packages/models/src/SurveyResults.ts
import { ChoiceValueSchema } from './ChoiceValue';
```

## Enforcement

### Automated

- Linter rule: `typescript/consistent-type-exports` reports `export *` of a file that only exports
  types
- knip (`pnpm run knip`) reports exports that api and website don't use

### AI Review Instructions

When reviewing a PR that touches files matching `packages/models/src/**/*.ts`, check for:

- [ ] A model file api or website needs that is not re-exported from `packages/models/src/index.ts`
- [ ] `export type *` hiding a value (`asX` helper, enum) that a consumer needs at runtime
- [ ] A schema shared between model files that lives in one of them instead of its own file

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                       |
| -------- | ---------- | ----------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                         |
| Standard | 2026-12-29 | Export what consumers use; shared schemas in their own file |
