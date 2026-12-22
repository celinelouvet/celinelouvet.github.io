---
id: breakpoint-names
title: Use the standard breakpoint names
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

# Use the standard breakpoint names

## Rule

Name breakpoint-specific folders and file suffixes only with `aboveLg`, `belowLg`, `belowMd`, `betweenMdAndLg` or `print`.

## Rationale

The same five names are used for responsive variant folders and for breakpoint stories, so a variant is found by name everywhere.

## Examples

### Bad

```text
apps/website/src/components/features/resume/desktop/
ColorModeMenuInner.mobile.stories.tsx
```

### Good

```text
# from the repo
apps/website/src/components/features/resume/aboveLg/
apps/website/src/components/features/resume/betweenMdAndLg/
apps/website/src/components/features/header/colorModeMenu/ColorModeMenuInner.belowLg.stories.tsx
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks these names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or `apps/website/src/**/*.tsx`, check for:

- [ ] A breakpoint folder or file suffix using another name (`mobile`, `desktop`, `small`, `md`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
