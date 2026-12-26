---
id: story-variant-grid-for-each
title: Loop variant grids with For over an as const array
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.stories.tsx"
---

# Loop variant grids with For over an as const array

## Rule

To show every variant, declare `const variants = [...] as const`, derive
`type Variant = (typeof variants)[number]`, and render with `<For each={variants}>`.

## Rationale

`as const` keeps the variant names as literal types, so each one is checked against the component's
`variant` prop. One array drives the grid, so adding a variant is a one-line change instead of a copied
block.

## Examples

### Bad

```tsx
// apps/website/src/components/core/media/picture/Picture.stories.tsx
const sizes = ['md', 'lg', 'full'] as const;
// …
{sizes.map((size) => (
  <>
    <GridItem>
      <Text fontWeight="700">{size}</Text>
    </GridItem>
    // …
  </>
))}
```

### Good

```tsx
// apps/website/src/components/core/feedback/failure/Failure.stories.tsx
const variants = [
  'subtle', 'surface', 'solid', 'outline', 'slide', 'rightSlide',
] as const;
type Variant = (typeof variants)[number];
// …
<For each={variants}>
  {(variant: Variant) => <Item key={variant} variant={variant} />}
</For>
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks how variant grids are rendered

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.stories.tsx`, check for:

- [ ] A variant or size grid written as one copied block per value
- [ ] A variants array without `as const` (its items widen to `string`)
- [ ] `variants.map(...)` / `sizes.map(...)` instead of `<For each={variants}>` in new or edited grids
- [ ] A `<For>` child without a `key` (an `<Item>` or a `<React.Fragment>` wrapping several grid cells)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
