---
id: component-has-colocated-story
title: Give every component a stories file next to it
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Give every component a stories file next to it

## Rule

Every component `X.tsx` has a `X.stories.tsx` in the same folder.

## Rationale

Stories are how components are reviewed and checked in isolation (variants, breakpoints, colour modes).
Keeping the story next to the component makes a missing story visible in the folder listing and keeps
both files moving together.

## Examples

### Bad

```text
core/feedback/failure/
├── Failure.tsx
├── Failure.slot-recipe.ts
└── index.ts
```

### Good

```text
// apps/website/src/components/core/feedback/failure/
core/feedback/failure/
├── Failure.slot-recipe.ts
├── Failure.stories.tsx
├── Failure.tsx
└── index.ts
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks that a component has a sibling story file

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] A new component file (`X.tsx` exporting a component) with no `X.stories.tsx` in the same folder
- [ ] A story added in a different folder from its component
- [ ] Do not flag vendored `apps/website/src/components/ui`, slide files under `components/slideDecks` (covered
      by deck stories), small `parts` already shown through their parent's story, or existing components
      the PR does not add

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
