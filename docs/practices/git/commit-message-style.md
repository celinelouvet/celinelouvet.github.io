---
id: commit-message-style
title: Write commit messages as imperative, capitalised sentences
stage: standard
applies_to: [git]
file_patterns: ["**/*"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "**/*"
---

# Write commit messages as imperative, capitalised sentences

## Rule

Commit messages are imperative and capitalised, with no prefix (no Conventional Commits) and no trailing
period. Start with a verb: `Add`, `Fix`, `Use`, `Upgrade`, `Remove`, `Update`, `Move`.

## Rationale

Every commit in the history follows this style; a consistent log reads as a list of changes and is easy
to scan without tooling.

## Examples

### Bad

```text
feat(slides): added the why section.
```

### Good

```text
Remove voxxed lux
Refactor presenter's page
Add volunteer work to resume
```

## Enforcement

### Automated

- Linter rule: `none`: no commit-msg hook is configured

### AI Review Instructions

When reviewing a PR, check for:

- [ ] Commit messages with a prefix (`feat:`, `fix(x):`), lowercase first word, past tense, or a trailing period
- [ ] Do not flag merge commits created by GitHub

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
