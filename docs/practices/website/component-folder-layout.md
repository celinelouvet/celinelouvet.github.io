---
id: component-folder-layout
title: Give each component its own camelCase folder
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**", "apps/website/src/components/features/**"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/**"
  - "apps/website/src/components/features/**"
---

# Give each component its own camelCase folder

## Rule

Each component lives in a camelCase folder holding `Name.tsx`, `Name.recipe.ts` or
`Name.slot-recipe.ts`, `Name.stories.tsx` and `index.ts`. Write the story following
`docs/practices/storybook/index.md`.

## Rationale

All core components and most feature components follow this layout, so a component's code, styles,
story and public exports are always found in the same place.

## Examples

### Bad

```text
components/core/feedback/
├── Failure.tsx
├── failureRecipe.ts
└── stories/Failure.stories.tsx
```

### Good

```text
# apps/website/src/components/core/feedback/failure
failure/
├── Failure.slot-recipe.ts
├── Failure.stories.tsx
├── Failure.tsx
└── index.ts
```

## Enforcement

### Automated

- Linter rule: `none`: file layout is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**` or
`apps/website/src/components/features/**`, check for:

- [ ] A new component file placed directly in a category or feature folder instead of its own folder
- [ ] A component folder that is not camelCase (`page-container`, `PageContainer`)
- [ ] Recipe, story or barrel files named differently from `Name.recipe.ts`, `Name.slot-recipe.ts`,
      `Name.stories.tsx`, `index.ts`
- [ ] Do not flag the vendored `apps/website/src/components/ui` (kebab-case files) or slide decks

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
