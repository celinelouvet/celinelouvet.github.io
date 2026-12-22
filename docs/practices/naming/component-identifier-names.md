---
id: component-identifier-names
title: Name components in PascalCase with the house patterns
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.tsx", "apps/website/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.tsx"
  - "apps/website/src/**/*.ts"
---

# Name components in PascalCase with the house patterns

## Rule

- Components are PascalCase named exports.
- The presentational half of a split component is `XInner`.
- A Chakra import that clashes with a house component is aliased `ChakraX`.
- Slide layouts are `SlideContent<Layout>`; deck views are `SlideDeckFor<View>`.

## Rationale

These names say what a component is from its name alone: `XInner` is the hook-free part used in stories, `ChakraX` is the raw library component, and `SlideContent*` / `SlideDeckFor*` group layouts and views.

## Examples

### Bad

```tsx
import { Container } from '@chakra-ui/react';

export const ColorModeMenuView: React.FC<Props> = (props) => { /* … */ };
export default ColorModeMenuView;
```

### Good

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenu.tsx
export const ColorModeMenu: React.FC = () => {
  const { log } = useLogger();

  return <ColorModeMenuInner log={log} />;
};

// apps/website/src/components/core/layout/pageContainer/PageContainer.tsx
import {
  Container as ChakraContainer,
// …
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks component names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.tsx` or `apps/website/src/**/*.ts`, check for:

- [ ] A new component that is not PascalCase or is a default export (slide files and stories `meta` excepted)
- [ ] A presentational split named other than `XInner` (`XView`, `XPure`)
- [ ] A Chakra component imported under a name that shadows a house component instead of `ChakraX`
- [ ] A new slide layout not named `SlideContent<Layout>` or a deck view not named `SlideDeckFor<View>`
- [ ] Do not flag `apps/website/src/components/ui` (vendored)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
