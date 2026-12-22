---
id: override-chakra-built-ins
title: Customise Chakra built-ins in components/core/override
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/override/**", "apps/website/src/theme/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/override/**"
  - "apps/website/src/theme/**/*.ts"
---

# Customise Chakra built-ins in components/core/override

## Rule

Customise a Chakra built-in component in `components/core/override/<name>/`: a recipe-only folder
(`Button.recipe.ts`), or `X.override.tsx` when the component itself must change.

## Rationale

All overrides live in one category whose barrel feeds `overrideRecipes` / `overrideSlotRecipes` to the
theme, so every change to Chakra's defaults can be found in one place.

## Examples

### Bad

```typescript
// theme/system.config.ts: button styles patched in the theme config
recipes: { ...coreRecipes, button: defineRecipe({ /* … */ }) },
```

### Good

```text
# apps/website/src/components/core/override
override/
├── button/
│   ├── Button.recipe.ts
│   ├── Button.stories.tsx
│   └── index.ts
├── drawer/
│   ├── Drawer.override.tsx
│   ├── Drawer.slot-recipe.ts
│   └── …
└── index.ts
```

## Enforcement

### Automated

- Linter rule: `none`: file layout is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/override/**` or
`apps/website/src/theme/**/*.ts`, check for:

- [ ] A recipe for a Chakra built-in key (`button`, `card`, `tag`…) defined outside `core/override`
- [ ] A wrapped Chakra component re-implemented in another category instead of `X.override.tsx`
- [ ] A new override folder not merged into `overrideRecipes` / `overrideSlotRecipes`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
