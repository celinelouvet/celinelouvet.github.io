---
id: branches-and-deploys
title: Know which push deploys where
stage: standard
applies_to: [git]
file_patterns: [".github/workflows/*.yml"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - ".github/workflows/*.yml"
---

# Know which push deploys where

## Rule

The default branch is `v3`. Pushing any other branch deploys it to staging; pushing `v3` deploys to
production.

## Rationale

Deployment is wired to branches in CI (`.github/workflows/ci-appengine.yml` for staging,
`.github/workflows/cd-appengine.yml` for production), so a push is never just a backup: it ships.

## Enforcement

### Automated

- Linter rule: `none`: enforced by the CI workflow triggers, not by a linter

### AI Review Instructions

When reviewing a PR that touches files matching `.github/workflows/*.yml`, check for:

- [ ] Changes to branch triggers that would deploy `v3` to staging or other branches to production
- [ ] PRs targeting a branch other than `v3`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
