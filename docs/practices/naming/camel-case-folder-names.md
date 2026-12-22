---
id: camel-case-folder-names
title: Name folders in camelCase
stage: standard
applies_to: [typescript]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts", "tools/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
  - "tools/**/*.ts"
---

# Name folders in camelCase

## Rule

Name every folder in camelCase (`pageContainer`, `decisionEnforcement`, `surveyResults`).
Exception: the vendored Chakra snippets folder `apps/website/src/components/ui` is kebab-case.

## Rationale

Every folder under `apps/*/src` and `packages/*/src` is camelCase, so paths read the same everywhere and match the identifiers they export. `components/ui` comes from the Chakra CLI and is left as generated.

## Examples

### Bad

```text
apps/website/src/components/core/layout/page-container/
apps/website/src/components/core/layout/PageContainer/
```

### Good

```text
# from the repo
apps/website/src/components/core/layout/pageContainer/
apps/website/src/components/slideDecks/permissionsMysteries/contents/decisionEnforcement/
apps/api/src/surveyResults/
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks folder names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new or renamed folder that is kebab-case, snake_case or PascalCase
- [ ] Do not flag `apps/website/src/components/ui` (vendored, kebab-case), number-prefixed ordered folders (`1_mvpVersion`, see [numbered-section-subfolders](../slide-decks/numbered-section-subfolders.md)), or workspace folders such as `packages/config-eslint`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
