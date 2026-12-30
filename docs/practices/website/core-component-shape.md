---
id: core-component-shape
title: Write core components as named React.FC functions with ref as a prop and a recipe
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: no-restricted-properties
paths:
  - "apps/website/src/components/core/**/*.tsx"
---

# Write core components as named React.FC functions with ref as a prop and a recipe

## Rule

Core components are `export const X: React.FC<XProps> = function X(props)`: destructure
`const { children, ref, ...restProps } = props`, get styles from `useRecipe({ recipe: xRecipe })` or
`useSlotRecipe({ key: 'x' })`, and render `css={styles} ref={ref} {...restProps}` on the root.
Never use `React.forwardRef`.

## Rationale

React 19 passes `ref` as a regular prop, and `forwardRef` is slated for deprecation. The ref must
still reach the root DOM element: Chakra's `asChild` (a `Link` inside a `Button`, a `CloseButton`
inside a `Dialog.CloseTrigger`) merges its own ref with it. Destructuring `ref` keeps it out of
`restProps`, the named function shows up in React DevTools, and recipe variants are applied the
same way everywhere.

## Examples

### Bad

```tsx
export const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  function PageContainer(props, ref) {
    const { children, ...restProps } = props;
    // …
  },
);
```

### Good

```tsx
// apps/website/src/components/core/layout/pageContainer/PageContainer.tsx
export const PageContainer: React.FC<PageContainerProps> = function PageContainer(props) {
  const { children, ref, ...restProps } = props;

  const recipe = useRecipe({ recipe: pageContainerRecipe });
  const styles = recipe(restProps);

  return (
    <ChakraContainer css={styles} ref={ref} {...restProps}>
      {children}
    </ChakraContainer>
  );
};
```

## Enforcement

### Automated

- Linter rule: `no-restricted-properties` (error) on `React.forwardRef`, in
  `packages/config-oxlint/src/practices.config.ts`, off for `components/ui`. A named
  `import { forwardRef } from 'react'` already warns through `react-namespace-import`. The
  lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.
- `apps/website/src/components/core/passRefToDom.test.tsx` checks that core components pass `ref`
  to their DOM element.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**/*.tsx`, check
for:

- [ ] A core component declared as an arrow function instead of `= function X(props)`
- [ ] `ref` left inside `restProps` instead of destructured next to `children`
- [ ] `ref` moved from the rendered root to an inner element
- [ ] Props destructured in the signature instead of `const { …, ref, ...restProps } = props`
- [ ] Styles hard-coded as style props instead of coming from `useRecipe` / `useSlotRecipe`
- [ ] Do not flag stories, `X.override.tsx` re-exports of Chakra parts, or `components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                  |
| -------- | ---------- | ------------------------------------------------------ |
| Standard | 2026-12-22 | Extracted from code                                    |
| Standard | 2026-12-30 | `ref` as a prop instead of `forwardRef`; lint at error |
