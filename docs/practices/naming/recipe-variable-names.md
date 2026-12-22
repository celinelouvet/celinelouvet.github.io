---
id: recipe-variable-names
title: Name recipes xRecipe and xSlotRecipe
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Name recipes xRecipe and xSlotRecipe

## Rule

Name a recipe `<component>Recipe` (`defineRecipe`) and a slot recipe `<component>SlotRecipe` (`defineSlotRecipe`), camelCase.

## Rationale

Every recipe follows this pattern, which tells the two Chakra recipe kinds apart and matches the `.recipe.ts` / `.slot-recipe.ts` file name.

## Examples

### Bad

```typescript
export const ListStyles = defineSlotRecipe({ /* … */ });
```

### Good

```typescript
// apps/website/src/components/core/list/List.slot-recipe.ts
export const listSlotRecipe = defineSlotRecipe({
  slots: listAnatomy.keys(),
  // …
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks recipe names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or `apps/website/src/**/*.tsx`, check for:

- [ ] A new recipe not named `xRecipe`, or a slot recipe not named `xSlotRecipe`
- [ ] Do not flag `apps/website/src/components/ui` (vendored)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
