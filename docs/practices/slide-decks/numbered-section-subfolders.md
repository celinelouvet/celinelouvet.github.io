---
id: numbered-section-subfolders
title: Split a big section into number-prefixed sub-folders
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/index.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/index.ts"
---

# Split a big section into number-prefixed sub-folders

## Rule

Split a big section into number-prefixed sub-folders (`1_mvpVersion`, `2_finalVersion`), each with its
own `index.ts`, and spread them into the parent section's array.

## Rationale

The number prefix keeps the folders sorted in talk order, and the folder name doesn't repeat the
section name. Newer code uses this instead of section-name prefixes (`during/duringStack`).

## Examples

### Bad

```text
// apps/website/src/components/slideDecks/highwayToFail/contents/during
during/duringWhere/
during/duringEssec/
during/duringStack/
```

### Good

```typescript
// apps/website/src/components/slideDecks/permissionsMysteries/contents/example/index.ts
import ExampleMvpVersion from './1_mvpVersion';
import ExampleFinalVersion from './2_finalVersion';
import ExampleTitle from './ExampleTitle';

export default [
  ExampleTitle,
  ...ExampleMvpVersion,
  ...ExampleFinalVersion,
] satisfies Slide[];
```

## Enforcement

### Automated

- Linter rule: `none`: ESLint does not check folder names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/index.ts`, check for:

- [ ] New sub-folders named with the section prefix (`duringStack`) instead of a number prefix (`1_stack`)
- [ ] A sub-folder without its own `index.ts`, or not spread into the parent array
- [ ] Do not flag older sub-folders untouched by the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
