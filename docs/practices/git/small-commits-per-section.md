---
id: small-commits-per-section
title: Split a feature branch into small commits, one per step or section
stage: standard
applies_to: [git]
file_patterns: ["**/*"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "**/*"
---

# Split a feature branch into small commits, one per step or section

## Rule

Make one small commit per step or section, named `<Feature> - Add <Section>`. Pull requests are merged
with a merge commit titled `<Title> (#NNN)`.

## Rationale

Small, section-sized commits make each step reviewable on its own and keep the history readable after
the merge commit groups them under the PR title.

## Examples

### Bad

```text
WIP permissions mysteries (one commit with every section)
```

### Good

```text
Permissions mysteries - Add main title
Permissions mysteries - Add introduction
Permissions mysteries - Add Why
Add Permisssions Mysteries - Part 1 (#160)   ← merge commit
```

## Enforcement

### Automated

- Linter rule: `none`: commit granularity can't be linted

### AI Review Instructions

When reviewing a PR, check for:

- [ ] A single commit mixing several unrelated sections or steps
- [ ] Section commits not following `<Feature> - Add <Section>`
- [ ] Squash or rebase merges instead of a merge commit `<Title> (#NNN)`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
