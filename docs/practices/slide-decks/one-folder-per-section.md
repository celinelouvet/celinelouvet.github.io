---
id: one-folder-per-section
title: Put each section in its own folder with an ordered index
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/index.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/index.ts"
---

# Put each section in its own folder with an ordered index

## Rule

One camelCase folder per section. Its `index.ts` default-exports the ordered array
`[...] satisfies Slide[]`, with the title slide first.

## Rationale

The order of the array is the order of the talk, so each section keeps it in one place.
`satisfies Slide[]` type-checks every slide and keeps the literal type. Newer decks dropped the older
`index.ts` that re-exports a separate `slides.ts`.

## Examples

### Bad

```typescript
// apps/website/src/components/slideDecks/highwayToFail/contents/during/index.ts
export { slides as default } from './slides';

// apps/website/src/components/slideDecks/highwayToFail/contents/during/slides.ts
export const slides = [
  DuringSectionTitle,
  ...DuringWhere,
  // …
] satisfies Slide[];
```

### Good

```typescript
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/index.ts
import Architectures1a from './Architectures1a';
// …
import Title from './Title';

export default [
  Title,
  Architectures1a,
  // …
  Architectures2d,
] satisfies Slide[];
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks slide ordering or export shape

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/index.ts`, check for:

- [ ] A section `index.ts` that re-exports from a separate `slides.ts` instead of default-exporting the array
- [ ] A missing `satisfies Slide[]`, or an `as Slide[]` cast
- [ ] A section whose title slide is not first in the array
- [ ] Do not flag older sections untouched by the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
