---
id: export-recipes-from-component-index
title: Export a component's recipe map from its index
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**/index.ts", "apps/website/src/theme/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/**/index.ts"
  - "apps/website/src/theme/**/*.ts"
---

# Export a component's recipe map from its index

## Rule

A component's `index.ts` exports the component plus a `recipe` or `slotRecipe` map keyed by theme key.
Category barrels merge these maps up to `coreRecipes` / `coreSlotRecipes`, which the theme consumes.

## Rationale

Registering a recipe is part of adding a component; the theme picks it up through the barrels.

## Examples

### Bad

```typescript
// theme/system.config.ts: recipe registered by hand, away from the component
import { failureSlotRecipe } from 'src/components/core/feedback/failure/Failure.slot-recipe';
// …
slotRecipes: { ...coreSlotRecipes, failure: failureSlotRecipe },
```

### Good

```typescript
// apps/website/src/components/core/feedback/failure/index.ts
import { failureSlotRecipe } from './Failure.slot-recipe';

export { Failure } from './Failure';

export const slotRecipe = {
  failure: failureSlotRecipe,
} as ThemingConfig['slotRecipes'];
```

```typescript
// apps/website/src/theme/system.config.ts
recipes: { ...coreRecipes },
slotRecipes: { ...coreSlotRecipes },
```

## Enforcement

### Automated

- Linter rule: `none`: theme registration is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**/index.ts` or
`apps/website/src/theme/**/*.ts`, check for:

- [ ] A new recipe file whose component `index.ts` does not export a `recipe` / `slotRecipe` map
- [ ] A category barrel that does not spread the new map into its `xRecipes` / `xSlotRecipes`
- [ ] A recipe imported directly into `theme/system.config.ts` instead of going through
      `coreRecipes` / `coreSlotRecipes`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
