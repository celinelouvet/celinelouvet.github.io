---
id: get-slides-spread
title: Build getSlides by spreading sections into a typed array
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/slides.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/slides.ts"
---

# Build getSlides by spreading sections into a typed array

## Rule

`contents/slides.ts` starts with `'use client'` and exports
`getSlides = () => [...A, ...B] satisfies Slide[]`. Don't use `([] as Slide[]).concat(...)`.

## Rationale

The spread with `satisfies` reads like the talk outline and type-checks each section without a cast.
It replaced the older `concat` form.

## Examples

### Bad

```typescript
// apps/website/src/components/slideDecks/choiceMustGoOn/contents/slides.ts
export const getSlides = () => {
  return ([] as Slide[]).concat(
    MainTitle,
    Preface,
    // …
  );
};
```

### Good

```typescript
// apps/website/src/components/slideDecks/permissionsMysteries/contents/slides.ts
'use client';

import type { Slide } from 'src/components/slide';
// …
export const getSlides = () => {
  return [
    ...MainTitle,
    ...Introduction,
    // …
    ...Architectures,
  ] satisfies Slide[];
};
```

## Enforcement

### Automated

- Linter rule: `none`: no rule bans this `concat` pattern

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/slides.ts`, check for:

- [ ] A missing `'use client'` directive at the top
- [ ] `([] as Slide[]).concat(...)` or an `as Slide[]` cast instead of spread + `satisfies Slide[]`
- [ ] Do not flag `choiceMustGoOn` or `highwayToFail` if the PR does not touch their `slides.ts`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
