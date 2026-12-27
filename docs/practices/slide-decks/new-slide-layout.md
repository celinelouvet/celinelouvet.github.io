---
id: new-slide-layout
title: Add a slide layout to the framework in every place it is wired
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slide/slideContent/**/*.ts", "apps/website/src/components/slide/slideContent/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slide/slideContent/**/*.ts"
  - "apps/website/src/components/slide/slideContent/**/*.tsx"
---

# Add a slide layout to the framework in every place it is wired

## Rule

A new layout is `slide/slideContent/contents/<layoutCamel>/SlideContent<Layout>.tsx` + `.stories.tsx` +
`index.ts`. Then add it to the `SlideContentTypes` enum, its zod schema, the `ContentsSchema`
discriminated union and the `switch` in `SlideContent.tsx`.

## Rationale

Every layout is wired this way: the enum value is the `type` slides pass, the schema and union type its
props, and the `switch` renders it. Missing one step leaves a `type` that does not type-check or does
not render.

## Examples

### Bad

```tsx
// a layout added only as a component, used directly from a slide
export const content = <SlideContentQuote quote="…" />;
```

### Good

```tsx
// apps/website/src/components/slide/slideContent/contents/titleWithContent/
//   SlideContentTitleWithContent.tsx, SlideContentTitleWithContent.stories.tsx, index.ts

// apps/website/src/components/slide/slideContent/types.ts
titleWithContent = 'titleWithContent', // in enum SlideContentTypes
const ContentTitleWithContentSchema = z.object({ /* … */ });
// … listed in ContentsSchema = z.discriminatedUnion('type', [...])

// apps/website/src/components/slide/slideContent/SlideContent.tsx
case SlideContentTypes.titleWithContent:
  return <SlideContentTitleWithContent {...props} />;
```

## Enforcement

### Automated

- Linter rule: `none`: TypeScript catches some missing pieces, but not a missing story or `switch` case

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slide/slideContent/**`, check for:

- [ ] A new layout folder missing `SlideContent<Layout>.tsx`, its `.stories.tsx` or `index.ts`
- [ ] A new layout not added to `SlideContentTypes`, to a zod schema in `ContentsSchema`, or to the `switch` in `SlideContent.tsx`
- [ ] Do not flag existing folder/component name mismatches (`content2Columns` → `SlideContentWith2Columns`) the PR does not touch

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
