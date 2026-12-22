---
id: styles-in-recipes-for-core-components
title: Keep core styles in recipes and feature styles inline
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**/*.tsx", "apps/website/src/components/core/**/*.ts", "apps/website/src/components/features/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/**/*.tsx"
  - "apps/website/src/components/core/**/*.ts"
  - "apps/website/src/components/features/**/*.tsx"
---

# Keep core styles in recipes and feature styles inline

## Rule

Core components keep their styles in recipe files (`X.recipe.ts` / `X.slot-recipe.ts`); feature
components style with inline Chakra style props.

## Rationale

Core components are reused and themed, so their styles and variants belong in recipes registered with
the theme; feature components are one-off layouts where inline props are easier to read.

## Examples

### Bad

```tsx
// a core component with hard-coded styles
<ChakraContainer maxWidth="8xl" paddingX="4" ref={ref} {...restProps}>
```

### Good

```typescript
// apps/website/src/components/core/override/button/Button.recipe.ts
export const buttonRecipe = defineRecipe({
  variants: {
    variant: {
      solid: {
        color: 'white',
        backgroundColor: 'brand.500',
        // …
```

```tsx
// apps/website/src/components/features/home/conventions/parts/TalkDetails.tsx
<Flex
  width="100%"
  direction={{ base: 'column', lg: 'row' }}
  gap="4"
```

## Enforcement

### Automated

- Linter rule: `none`: styling location is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**` or
`apps/website/src/components/features/**/*.tsx`, check for:

- [ ] Style props or `css` objects written inside a core component instead of its recipe
- [ ] A recipe created for a one-off feature component
- [ ] Do not flag layout props that callers pass to a core component, or `components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
