---
id: core-components-by-category
title: Group core components by category folder
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/**"
---

# Group core components by category folder

## Rule

Put each core component in one of the category folders of `components/core`: `disclosure`,
`feedback`, `layout`, `list`, `media`, `navigation`, `overlay`, `override`, `survey`, `typography`.

## Rationale

Every core component sits in a category, and each category has a barrel that `components/core/index.ts`
re-exports and whose recipes it merges, so the categories are also how recipes reach the theme.

## Examples

### Bad

```text
components/core/
├── failure/        # loose component next to the categories
└── feedback/
```

### Good

```typescript
// apps/website/src/components/core/index.ts
export * from './disclosure';
export * from './feedback';
export * from './layout';
// …
export * from './typography';
```

## Enforcement

### Automated

- Linter rule: `none`: file layout is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**`, check for:

- [ ] A component folder created directly under `components/core` instead of inside a category
- [ ] A new category folder when an existing one fits
- [ ] A new component not exported from its category barrel

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
