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
are at most 35 characters. No `/`, no user prefix (`celinelouvet/…`), no uppercase.

## Rationale

CI deploys every branch to App Engine with the branch name as the version (`--version="${{ github.ref_name }}"`
in `.github/actions/turbo-deploy-gae/action.yml`), and App Engine only accepts lowercase letters, digits and
hyphens, up to 63 characters. A branch like `celinelouvet/practices-definition` passes build, typecheck and
lint, then fails at deploy. The same name is also `VERSION_NAME`, which partitions Datastore data.

App Engine allows versions up to 63 characters, but the staging hostname
`<branch>-dot-api-dot-celinelouvet-cv.ew.r.appspot.com` puts the branch name in one DNS label, which is
also limited to 63 characters. `-dot-api-dot-celinelouvet-cv` takes 28, leaving 35 for the branch. A longer
name deploys, then the post-deploy test fails with `fetch failed` because the hostname does not resolve
(#188, `deps-testing-library-typescript-eslint`, 38 characters).

## Examples

### Bad

```text
celinelouvet/practices-definition   # "/" rejected by App Engine
Permissions-Mysteries               # uppercase
deps-testing-library-typescript-eslint  # 38 characters: API hostname does not resolve
```

### Good

```text
permissions
presenter-page
practices-definition
deps-testing-library-ts-eslint
```

## Enforcement

### Automated

- Linter rule: `none`: the deploy step fails on an invalid name (`gcloud app deploy … --version`), and the
  post-deploy test fails on a name over 35 characters, but only after build, typecheck and lint

### AI Review Instructions

When reviewing a PR, check for:

- [ ] A head branch name containing `/`, uppercase letters, characters other than `a-z`, `0-9` and `-`, or
      more than 35 characters
- [ ] Workflow changes that use `github.ref_name` as an App Engine version without sanitizing it

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                  |
| -------- | ---------- | -------------------------------------- |
| Standard | 2026-12-22 | Added after a failed deploy            |
| Standard | 2026-12-26 | Limit lowered from 63 to 35 after #188 |
