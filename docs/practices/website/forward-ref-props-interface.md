---
id: forward-ref-props-interface
title: Type forwardRef component props as an exported interface with variant props
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Type forwardRef component props as an exported interface with variant props

## Rule

forwardRef components declare `export interface XProps extends ChakraProps,
React.PropsWithChildren<XVariantProps> {}` with `type XVariantProps = RecipeVariantProps<typeof
xRecipe>` (or `SlotRecipeProps<'x'>`).

## Rationale

Extending the Chakra props and the recipe's variant props lets callers pass any style prop and every
recipe variant, type-checked; exporting the interface lets wrappers and stories reuse it.

## Examples

### Bad

```tsx
type PageContainerProps = ContainerProps & {
  variant?: 'narrow' | 'wide'; // duplicates the recipe variants by hand
};
```

### Good

```tsx
// apps/website/src/components/core/layout/pageContainer/PageContainer.tsx
type PageContainerVariantProps = RecipeVariantProps<typeof pageContainerRecipe>;

export interface PageContainerProps
  extends ContainerProps,
    React.PropsWithChildren<PageContainerVariantProps> {}
```

## Enforcement

### Automated

- Linter rule: `none`: `@typescript-eslint/consistent-type-definitions` is not enabled

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] A forwardRef component whose props are a `type` alias or are not exported
- [ ] Recipe variants re-declared by hand instead of `RecipeVariantProps<typeof xRecipe>` /
      `SlotRecipeProps<'x'>`
- [ ] Props not extending the Chakra props of the rendered root
- [ ] Do not flag `components/ui` or slide decks

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
