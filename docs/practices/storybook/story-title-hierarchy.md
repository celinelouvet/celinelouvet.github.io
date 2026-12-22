---
id: story-title-hierarchy
title: Title stories by area
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.stories.tsx"
---

# Title stories by area

## Rule

Set `meta.title` by area: `'Core/<Category>'`, `'Features/<Feature>/Parts'`, `'SlideDeck/<Component>'`,
`'Talks/<Deck>/Contents|Notes'`.

## Rationale

The title is the Storybook sidebar path. Mirroring the `components/core`, `components/features`,
`components/slide` and `components/slideDecks` folders keeps the sidebar navigable as stories grow.

## Examples

### Bad

```tsx
const meta = {
  title: 'ColorModeMenu',
  component: ColorModeMenuComponent,
} satisfies Meta<typeof ColorModeMenuComponent>;
```

### Good

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenuInner.aboveLg.stories.tsx
const meta = {
  title: 'Features/Header/AboveLg/Parts',
  component: ColorModeMenuComponent,
} satisfies Meta<typeof ColorModeMenuComponent>;
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks story title values

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.stories.tsx`, check for:

- [ ] A `title` that does not start with `Core/`, `Features/`, `SlideDeck/` or `Talks/`
- [ ] A `Core/` or `Features/` title that does not match the component's folder (e.g. a `core/feedback`
      component titled `Core/Layout`)
- [ ] A deck story titled other than `'Talks/<DeckPascal>/Contents'` or `'Talks/<DeckPascal>/Notes'`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
