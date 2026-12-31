---
id: component-props-interface
title: Type Chakra-based component props as an interface with ref and variant props
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Type Chakra-based component props as an interface with ref and variant props

## Rule

Components that wrap a Chakra element declare `interface XProps extends ChakraProps,
React.RefAttributes<HTMLXElement>, React.PropsWithChildren<XVariantProps> {}` with
`type XVariantProps = RecipeVariantProps<typeof xRecipe>` (or `SlotRecipeProps<'x'>`). The
component's own props go in the interface body, never in an object literal inside `extends`
(`React.PropsWithChildren<{…}>`). Don't `Omit` `children` from the Chakra props next to
`React.PropsWithChildren`, which adds back the same `React.ReactNode`: `Omit<ChakraProps, 'children'>`
is only for props that don't include `React.PropsWithChildren`. The interface stays local; export it
only when another module imports it.

## Rationale

Extending the Chakra props and the recipe's variant props lets callers pass any style prop and every
recipe variant, type-checked. Chakra builds its props from `ComponentPropsWithoutRef`, so they
exclude `ref`: `React.RefAttributes<HTMLXElement>` adds it back, typed to the rendered root.
Like any export, it is part of the folder interface (`index-barrel-in-every-folder`), so it is
exported only when another module uses it.

## Examples

### Bad

```tsx
type PageContainerProps = ContainerProps & {
  variant?: 'narrow' | 'wide'; // duplicates the recipe variants by hand, and has no ref
};
```

### Good

```tsx
// apps/website/src/components/core/layout/pageContainer/PageContainer.tsx
type PageContainerVariantProps = RecipeVariantProps<typeof pageContainerRecipe>;

interface PageContainerProps
  extends
    ContainerProps,
    React.RefAttributes<HTMLDivElement>,
    React.PropsWithChildren<PageContainerVariantProps> {}
```

```tsx
// apps/website/src/components/features/resume/Resume.tsx
interface ResumeProps
  extends BoxProps, React.RefAttributes<HTMLDivElement>, React.PropsWithChildren {
  resume: Resume;
}
```

## Enforcement

### Automated

- Linter rule: `none`: `typescript/consistent-type-definitions` is not enabled; a missing
  `React.RefAttributes` fails `tsc` when the component destructures `ref`

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] A component wrapping a Chakra element whose props are a `type` alias
- [ ] Props exported without another module importing them
- [ ] Props without `React.RefAttributes<HTMLXElement>`, or with the wrong element type
- [ ] Recipe variants re-declared by hand instead of `RecipeVariantProps<typeof xRecipe>` /
      `SlotRecipeProps<'x'>`
- [ ] Props not extending the Chakra props of the rendered root
- [ ] `Omit<ChakraProps, 'children'>` next to `React.PropsWithChildren`
- [ ] Own props in an object literal inside `extends` (`React.PropsWithChildren<{ resume: Resume }>`)
- [ ] Do not flag `components/ui` or slide decks

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                                      |
| -------- | ---------- | ------------------------------------------------------------------------------------------ |
| Standard | 2026-12-22 | Extracted from code                                                                        |
| Standard | 2026-12-30 | Renamed from `forward-ref-props-interface`; adds `ref`                                     |
| Standard | 2026-12-31 | Own props in the interface body; no `Omit` of `children` added back; local unless imported |
