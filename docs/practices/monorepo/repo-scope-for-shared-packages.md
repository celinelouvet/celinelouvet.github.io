---
id: repo-scope-for-shared-packages
title: Name shared packages and tools @repo/<name>, apps bare
stage: standard
applies_to: [json]
file_patterns: ["apps/*/package.json", "packages/*/package.json", "tools/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "tools/*/package.json"
---

# Name shared packages and tools @repo/<name>, apps bare

## Rule

Packages under `packages/` and `tools/` are named `@repo/<name>`; apps under `apps/` have a bare name
(`website`, `api`).

## Rationale

The `@repo/` scope makes internal workspace dependencies obvious in imports and `package.json`, and
cannot clash with a public npm package. Apps are never imported, so they keep short names for
`turbo --filter`.

## Examples

### Bad

```json
// packages/foo/package.json (illustrative)
{ "name": "models" }
// apps/foo/package.json (illustrative)
{ "name": "@repo/api" }
```

### Good

```json
// packages/models/package.json
{ "name": "@repo/models" }
// tools/resume-generator/package.json
{ "name": "@repo/resume-generator" }
// apps/api/package.json
{ "name": "api" }
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json` or
`tools/*/package.json`, check for:

- [ ] A package in `packages/` or `tools/` whose `name` is not `@repo/<name>`
- [ ] An app in `apps/` whose `name` is scoped
- [ ] Do not flag the root `package.json` name

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
