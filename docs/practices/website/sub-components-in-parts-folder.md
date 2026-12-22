---
id: sub-components-in-parts-folder
title: Put sub-components in a parts folder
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

# Put sub-components in a parts folder

## Rule

Put a component's sub-components in a `parts/` folder with its own `index.ts` barrel, not in a
`components/` sub-folder.

## Rationale

`parts/` is the newer style (e.g. `features/talk/parts`, 2025-06); `components/` sub-folders are the
older one and read like a second `src/components` tree.

## Examples

### Bad

```text
# apps/website/src/components/core/list (older style)
list/
├── List.slot-recipe.ts
├── components/
│   ├── LinkItem.tsx
│   ├── TextItem.tsx
│   └── index.ts
└── index.ts
```

### Good

```text
# apps/website/src/components/features/home/conventions/parts
parts/
├── ConventionDetails.tsx
├── Header.tsx
├── TalkDetails.tsx
├── …
└── index.ts
```

## Enforcement

### Automated

- Linter rule: `none`: file layout is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**` or
`apps/website/src/components/features/**`, check for:

- [ ] A new `components/` sub-folder inside a component folder
- [ ] A `parts/` folder without an `index.ts` barrel
- [ ] Do not flag existing `components/` sub-folders the PR does not touch, nor slide decks

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
