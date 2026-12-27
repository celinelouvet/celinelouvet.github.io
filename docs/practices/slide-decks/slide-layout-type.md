---
id: slide-layout-type
title: Pick the slide layout with the type discriminator
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Pick the slide layout with the type discriminator

## Rule

Choose the layout with `<SlideContent type={SlideContentTypes.x}>` (`titleWithContent`,
`titleWithThinColumn`, `sectionTitle`…). Don't build a custom layout inside a slide; add a new layout
to the framework instead (see [new-slide-layout](new-slide-layout.md)).

## Rationale

The layouts in `apps/website/src/components/slide/slideContent` keep titles, spacing and color modes
the same on every slide, and the zod schema checks each layout's props. All slides use them.

## Examples

### Bad

```tsx
export const content = (
  <Box padding="brand.100">
    <Heading>Monolithe</Heading>
    <Box position="absolute" top={0} right={0}>MVP</Box>
    {/* … */}
  </Box>
);
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Architectures1a.tsx
export const content = (
  <SlideContent
    type={SlideContentTypes.titleWithContent}
    title="Monolithe"
    topRightCorner="MVP"
    alignContent="flex-start"
  >
    {/* … */}
  </SlideContent>
);
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks how slide content is built

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/*.tsx`, check for:

- [ ] A slide `content` not rooted in `<SlideContent type={SlideContentTypes.…}>`
- [ ] A slide rebuilding a title bar, columns or corner label by hand instead of using an existing layout's props
- [ ] Do not flag layout markup inside the slide body (e.g. `Center`, `Stack` around a visual)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
