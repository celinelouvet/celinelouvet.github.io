---
id: treat-chakra-ui-snippets-as-vendored
title: Treat components/ui as vendored Chakra snippets
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/ui/**"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/ui/**"
---

# Treat components/ui as vendored Chakra snippets

## Rule

`apps/website/src/components/ui/*` holds Chakra CLI snippets: don't restyle or rename them to house
conventions (kebab-case files and the default Chakra structure stay as generated). They follow the
repo formatter and lint rules like any other file: run `pnpm run format` after adding or regenerating
one, and fix what the linter reports (e.g. `rest` → `restProps`).

## Rationale

Keeping the snippets as generated lets them be regenerated or diffed against the Chakra CLI output;
house-style edits would be lost or cause conflicts on the next update.

## Enforcement

### Automated

- Linter rule: `none`: nothing distinguishes vendored files in the ESLint config

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/ui/**`, check for:

- [ ] Renames or convention-only rewrites of snippet files (e.g. kebab-case → camelCase file names)
- [ ] House styling added to a snippet instead of an override in `components/core/override`
- [ ] Do not flag snippet files added or regenerated with the Chakra CLI

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                   |
| -------- | ---------- | --------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                     |
| Standard | 2026-12-27 | Snippets follow the formatter (oxfmt)   |
| Standard | 2026-12-27 | Snippets follow the lint rules (oxlint) |
