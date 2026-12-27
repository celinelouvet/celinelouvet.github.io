---
id: reveal-steps-sibling-slides
title: Make step-by-step reveals sibling slides that keep hidden elements in place
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Make step-by-step reveals sibling slides that keep hidden elements in place

## Rule

A step-by-step reveal is a set of sibling slides with letter suffixes (`Why1a`…`Why1d`). Elements not
shown yet stay in place with `opacity={0}` / `shown: false`.

## Rationale

The layout must not jump between steps.

## Examples

### Bad

```tsx
// Why1a.tsx: the second tile is left out, so the first one moves in Why1b
const data = [{ text: 'Besoin fonctionnel' }] satisfies Tile[];
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/why/Why1a.tsx
const data = [
  { text: 'Besoin fonctionnel', shown: false },
  { text: 'Règles', shown: false },
] satisfies Tile[];

// apps/website/src/components/slideDecks/permissionsMysteries/contents/why/Why1b.tsx
const data = [
  { text: 'Besoin fonctionnel', shown: true },
  { text: 'Règles', shown: false },
] satisfies Tile[];
```

## Enforcement

### Automated

- Linter rule: `none`: no rule can compare sibling slides

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**/*.tsx`, check for:

- [ ] Reveal steps that add or remove elements instead of toggling `opacity={0}` / `shown: false`
- [ ] Reveal steps not named as lettered siblings (`<Section><n>a`, `<Section><n>b`…)
- [ ] Animations or state inside one slide used to reveal content step by step

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
