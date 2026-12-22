---
id: one-dependency-upgrade-per-commit
title: Upgrade one dependency per commit
stage: standard
applies_to: [json]
file_patterns: ["package.json", "apps/*/package.json", "packages/*/package.json", "tools/*/package.json", "package-lock.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "package.json"
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "tools/*/package.json"
  - "package-lock.json"
---

# Upgrade one dependency per commit

## Rule

Upgrade a single dependency per commit (across all packages that use it), titled `Upgrade <package>`.

## Rationale

The git history follows this pattern (`Upgrade zod`, `Upgrade tsup`, `Upgrade express`…), so a
regression can be bisected to one upgrade and reverted on its own.

## Examples

### Bad

```text
Upgrade dependencies        # zod, tsup and express bumped together
Bump zod to 4.3.6           # wrong title format
```

### Good

```text
# git log
c5288a7 Upgrade express
b48fb9b Upgrade tsup
b88db05 Upgrade zod
```

## Enforcement

### Automated

- Linter rule: `none`: commit structure is not checked

### AI Review Instructions

When reviewing a PR that touches files matching `package.json`, `apps/*/package.json`,
`packages/*/package.json`, `tools/*/package.json` or `package-lock.json`, check for:

- [ ] A commit that changes the version of more than one external dependency
- [ ] An upgrade commit not titled `Upgrade <package>`
- [ ] An upgrade mixed with unrelated code changes (code changes required by the upgrade itself are fine)
- [ ] Do not flag adding a new dependency together with the code that uses it

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
