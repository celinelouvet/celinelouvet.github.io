---
id: ordered-folder-number-prefix
title: Prefix ordered sub-folders with a number
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.ts", "apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.ts"
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Prefix ordered sub-folders with a number

## Rule

When sub-folders have an order, prefix them with `<n>_` and a camelCase name: `1_mvpVersion`, `2_finalVersion`.

## Rationale

The prefix keeps the folders sorted in reading order in the file tree. The older style repeated the parent name instead (`during/duringStack`), which carries no order.

## Examples

### Bad

```text
# from the repo (older)
apps/website/src/components/slideDecks/highwayToFail/contents/during/duringStack/
apps/website/src/components/slideDecks/highwayToFail/contents/during/duringSeed/
```

### Good

```text
# from the repo
apps/website/src/components/slideDecks/permissionsMysteries/contents/example/1_mvpVersion/
apps/website/src/components/slideDecks/permissionsMysteries/contents/example/2_finalVersion/
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks folder names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**/*.ts` or `apps/website/src/components/slideDecks/**/*.tsx`, check for:

- [ ] New ordered sub-folders without a `<n>_` prefix, or prefixed with the parent folder name
- [ ] Do not flag `highwayToFail` sub-folders untouched by the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
