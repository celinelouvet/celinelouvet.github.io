---
id: data-collections-snake-case-map
title: Store collections as Maps keyed by snake_case ids
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/data/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/data/**/*.ts"
---

# Store collections as Maps keyed by snake_case ids

## Rule

Collections referenced by id are `Map<string, X>` keyed by snake_case ids (`'scala_io_2018'`,
`'haskell_in_prod'`).

## Rationale

Talks point to their convention and talk subject by id (`conventionId`, `subjectId`), so lookups go
through `Map.get`. Data ids are snake_case everywhere; deck keys and URL segments are kebab-case, so the
two cannot be confused.

## Examples

### Bad

```typescript
// apps/website/src/data/parts/conventions.ts: mixed-case and hyphenated ids
[
  'paris_WebComponents',
  { name: 'Meetup Paris-WebComponents', language: 'FR', start: '2015-07-09' },
],
// …
  'yeeso_2024-04',
```

### Good

```typescript
// apps/website/src/data/parts/conventions.ts
export const conventions = new Map<string, Convention>([
  [
    'scala_io_2018',
    {
      name: 'Scala.io 2018',
      language: 'FR',
      start: '2018-10-29',
      end: '2018-10-31',
    },
  ],
  // …
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks Map keys

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/data/**/*.ts`, check for:

- [ ] A new collection looked up by id written as an array or a plain object instead of a `Map<string, X>`
- [ ] A new id that is not snake_case (camelCase, kebab-case, mixed case)
- [ ] Do not flag the existing `paris_WebComponents` and `yeeso_2024-04` ids: renaming them changes the
      `conventionId` in `data/parts/talks.ts`; flag only if the PR adds such ids

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
