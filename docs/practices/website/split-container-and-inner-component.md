---
id: split-container-and-inner-component
title: Split a hook-using container X from a presentational XInner
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/features/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/features/**/*.tsx"
---

# Split a hook-using container X from a presentational XInner

## Rule

When a component depends on hooks with side effects (API, logging), split it into a container `X`
that calls the hooks and a presentational `XInner` that receives their results as props.

## Rationale

Stories render `XInner` and inject the dependencies (`log: fn()`), so the component can be shown in
Storybook without calling the API.

## Examples

### Bad

```tsx
export const ColorModeMenu: React.FC = function ColorModeMenu() {
  const { log } = useLogger(); // story cannot replace it
  const { colorMode, setColorMode } = useColorMode();
  // … menu markup
};
```

### Good

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenu.tsx
export const ColorModeMenu: React.FC = () => {
  const { log } = useLogger();

  return <ColorModeMenuInner log={log} />;
};
```

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenuInner.aboveLg.stories.tsx
export const ColorModeMenu: Story = {
  args: { log: fn() },
};
```

## Enforcement

### Automated

- Linter rule: `none`: component structure is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/features/**/*.tsx`,
check for:

- [ ] A new component that calls `useLogger`, `useApi` or another side-effect hook and renders
      substantial markup, with no `XInner` split
- [ ] A story that renders the container instead of `XInner`
- [ ] Do not flag hooks without side effects (`useTranslation`, `useColorMode`, `useBreakpointValue`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
