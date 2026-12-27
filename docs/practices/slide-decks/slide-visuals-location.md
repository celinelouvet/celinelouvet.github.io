---
id: slide-visuals-location
title: Put slide visuals in the components folder of their scope
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/components/**/*.tsx"
---

# Put slide visuals in the components folder of their scope

## Rule

Section-private visuals (SVG diagrams) go in `<section>/components/`, one named-export `React.FC` per
file. Deck-specific helpers go in `<deck>/components/`; cross-deck helpers in `slideDecks/components/`.

## Rationale

Every deck follows this. Keeping a visual next to the only slides that use it makes it easy to find,
and a helper moves up a level only when several sections or decks share it.

## Examples

### Bad

```tsx
// contents/architectures/Architectures1a.tsx: diagram inlined in the slide
export const content = (
  <SlideContent type={SlideContentTypes.titleWithContent} title="Monolithe">
    <chakra.svg viewBox="0 0 788 516">{/* … 200 lines of SVG … */}</chakra.svg>
  </SlideContent>
);
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/components/Monolith1.tsx
import { chakra, useToken } from '@chakra-ui/react';
import * as React from 'react';

export const Monolith1: React.FC = () => {
  const [brand_400] = useToken('colors', 'brand.400');
  // …
  return <chakra.svg viewBox="0 0 788 516">{/* … */}</chakra.svg>;
};
```

## Enforcement

### Automated

- Linter rule: `none`: ESLint does not check where components live

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**`, check for:

- [ ] Large SVG or diagram markup inlined in a slide file instead of `<section>/components/`
- [ ] A visual file with a default export or several components
- [ ] A helper used by several decks placed in one deck's folder, or a section-only visual placed in `slideDecks/components/`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
