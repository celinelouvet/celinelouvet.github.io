---
id: core-component-forward-ref-shape
title: Write core components with forwardRef and a recipe
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/**/*.tsx"
---

# Write core components with forwardRef and a recipe

## Rule

Core components use `React.forwardRef<HTMLEl, XProps>(function X(props, ref) {...})`: destructure
`const { children, ...restProps } = props`, get styles from `useRecipe({ recipe: xRecipe })` or
`useSlotRecipe({ key: 'x' })`, and render `css={styles} ref={ref} {...restProps}`.

## Rationale

All 56 core component files follow this shape: the ref reaches the DOM element, the named function
shows up in React DevTools, and recipe variants are applied the same way everywhere.

## Examples

### Bad

```tsx
export const PageContainer = (props: PageContainerProps) => (
  <ChakraContainer maxWidth="8xl" paddingX="4" {...props} />
);
```

### Good

```tsx
// apps/website/src/components/core/layout/pageContainer/PageContainer.tsx
export const PageContainer = React.forwardRef<
  HTMLDivElement,
  PageContainerProps
>(function PageContainer(props, ref) {
  const { children, ...restProps } = props;

  const recipe = useRecipe({ recipe: pageContainerRecipe });
  const styles = recipe(restProps);

  return (
    <ChakraContainer css={styles} ref={ref} {...restProps}>
      {children}
    </ChakraContainer>
  );
});
```

## Enforcement

### Automated

- Linter rule: `none`: component shape is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**/*.tsx`, check
for:

- [ ] A core component not wrapped in `React.forwardRef`, or wrapping an arrow function instead of a
      named `function X(props, ref)`
- [ ] Props destructured in the signature instead of `const { …, ...restProps } = props`
- [ ] Styles hard-coded as style props instead of coming from `useRecipe` / `useSlotRecipe`
- [ ] `ref` or `{...restProps}` not passed to the rendered root
- [ ] Do not flag stories, `X.override.tsx` re-exports of Chakra parts, or `components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
