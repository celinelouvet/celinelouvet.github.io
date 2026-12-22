---
id: branch-name-format
title: Name branches in short lowercase kebab-case
stage: standard
applies_to: [git]
file_patterns: [".github/workflows/*.yml", ".github/actions/**"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - ".github/workflows/*.yml"
  - ".github/actions/**"
---

# Name branches in short lowercase kebab-case

## Rule

Branch names use only lowercase letters, digits and hyphens, start and end with a letter or digit, and
are at most 63 characters. No `/`, no user prefix (`celinelouvet/…`), no uppercase.

## Rationale

CI deploys every branch to App Engine with the branch name as the version (`--version="${{ github.ref_name }}"`
in `.github/actions/turbo-deploy-gae/action.yml`), and App Engine only accepts lowercase letters, digits and
hyphens, up to 63 characters. A branch like `celinelouvet/practices-definition` passes build, typecheck and
lint, then fails at deploy. The same name is also `VERSION_NAME`, which partitions Datastore data.

## Examples

### Bad

```text
celinelouvet/practices-definition   # "/" rejected by App Engine
Permissions-Mysteries               # uppercase
```

### Good

```text
permissions
presenter-page
practices-definition
```

## Enforcement

### Automated

- Linter rule: `none`: the deploy step fails on an invalid name (`gcloud app deploy … --version`), but only
  after build, typecheck and lint

### AI Review Instructions

When reviewing a PR, check for:

- [ ] A head branch name containing `/`, uppercase letters, characters other than `a-z`, `0-9` and `-`, or
      more than 63 characters
- [ ] Workflow changes that use `github.ref_name` as an App Engine version without sanitizing it

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                        |
|----------|------------|------------------------------|
| Standard | 2026-12-22 | Added after a failed deploy  |
