---
id: component-props-interface
title: Type Chakra-based component props as an interface with ref and variant props
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: typescript/consistent-type-definitions, eslint-js/no-restricted-syntax
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Type Chakra-based component props as an interface with ref and variant props

## Rule

Components that spread their rest props and pass `ref` to a Chakra root declare
`interface XProps extends ChakraProps, React.RefAttributes<HTMLXElement>, React.PropsWithChildren<XVariantProps> {}`.
Other components follow `fc-props-local-interface`.

- `ChakraProps` are the props of the rendered root (`BoxProps`, `ContainerProps`…).
- `XVariantProps` is `type XVariantProps = RecipeVariantProps<typeof xRecipe>` (or
  `SlotRecipeProps<'x'>`); without a recipe, extend `React.PropsWithChildren` alone, or with the
  data type the component renders (`React.PropsWithChildren<Content>`).
- The component's own props go in the interface body, never in an object literal inside `extends`
  (`React.PropsWithChildren<{…}>`).
- Don't `Omit` `children` next to `React.PropsWithChildren`, which adds back the same
  `React.ReactNode`: `Omit<ChakraProps, 'children'>` is only for props that don't include
  `React.PropsWithChildren`.
- The interface stays local; export it only when another module imports it.

## Rationale

- `interface … extends` is TypeScript's default for object types (handbook, "Everyday Types").
- `RecipeVariantProps` inside `React.PropsWithChildren` is the shape Chakra's recipe docs give
  (`export interface ButtonProps extends React.PropsWithChildren<ButtonVariantProps> {}`). React's
  docs type `children` as `React.ReactNode` directly; for Chakra components we follow Chakra.
- Extending the root's Chakra props, like Chakra's own snippets (`ui/tag.tsx`), lets callers pass
  any style prop, type-checked; that is only true when the component spreads them on its root,
  hence the scope.
- House rules:
  - `React.RefAttributes<HTMLXElement>`: React 19 passes `ref` as a prop, but Chakra builds its
    props from `ComponentPropsWithoutRef`, so `ref` has to be added back, typed to the root;
  - the order Chakra props → `ref` → children, the fields in the body and no `Omit` of `children`
    keep every props interface the same shape;
  - like any export, the interface is part of the folder interface (`index-barrel-in-every-folder`).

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

- Linter rule: `typescript/consistent-type-definitions` reports `type XProps = {…}`, and
  `eslint-js/no-restricted-syntax` reports `type XProps = A & {…}` (`interface-for-object-types`)
- An intersection without a literal (`Omit<BoxProps, 'children'> & React.RefAttributes<…>`) isn't
  reported: review catches it
- A missing `React.RefAttributes` fails `tsc` when the component destructures `ref`

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] A component wrapping a Chakra element whose props are a `type` alias
- [ ] Props exported without another module importing them
- [ ] Props without `React.RefAttributes<HTMLXElement>`, or with the wrong element type
- [ ] Recipe variants re-declared by hand instead of `RecipeVariantProps<typeof xRecipe>` /
      `SlotRecipeProps<'x'>`
- [ ] Props not extending the Chakra props of the rendered root
- [ ] Props extending Chakra props in a component that doesn't spread them on its root
- [ ] `Omit<ChakraProps, 'children'>` next to `React.PropsWithChildren`
- [ ] Own props in an object literal inside `extends` (`React.PropsWithChildren<{ resume: Resume }>`)
- [ ] Do not flag `components/ui` or slide decks

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                                                                                                                 |
| -------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                                                                                                                   |
| Standard | 2026-12-30 | Renamed from `forward-ref-props-interface`; adds `ref`                                                                                                                |
| Standard | 2026-12-31 | Own props in the interface body; no `Omit` of `children` added back; local unless imported; scoped to components that forward to their root; sources in the Rationale |
