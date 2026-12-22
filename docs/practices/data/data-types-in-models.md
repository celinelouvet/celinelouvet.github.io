---
id: data-types-in-models
title: Declare website data types in data/models.ts
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/data/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/data/**/*.ts"
---

# Declare website data types in data/models.ts

## Rule

All website data types live in `apps/website/src/data/models.ts` and are composed with intersections
(`Experience = Period & Role & {...}`). Data files import them from `../models`.

## Rationale

One file gives the whole shape of the resume at a glance, and `data/index.ts` re-exports it
(`export type * from './models'`). Intersections reuse shared parts such as `Period` instead of repeating
`from` / `to` in every type.

## Examples

### Bad

```typescript
// data/parts/educations.ts
type Education = {
  from: string;
  to?: string;
  school: string;
  // …
};
```

### Good

```typescript
// apps/website/src/data/models.ts
export type Education = Period & {
  school: string;
  fullname?: string;
  diploma?: string;
  speciality?: string;
};
// …
export type Experience = Period &
  Role & {
    company?: string;
    // …
  };
```

## Enforcement

### Automated

- Linter rule: `none`: no rule restricts where types are declared

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/data/**/*.ts`, check for:

- [ ] A data type declared in a `data/parts` or `data/talks` file instead of `data/models.ts`
- [ ] A type that repeats fields of an existing one (`from` / `to`) instead of intersecting it (`Period & {...}`)
- [ ] Do not flag survey types imported from `@repo/models` (`SurveyPoll`, `SurveyPollQuestion`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
