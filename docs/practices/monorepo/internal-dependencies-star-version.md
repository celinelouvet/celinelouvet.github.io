---
id: internal-dependencies-star-version
title: Depend on internal packages with "*"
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

# Depend on internal packages with "*"

## Rule

Declare workspace dependencies as `"@repo/<name>": "*"`, never with a version number.

## Rationale

Every internal dependency in the repo uses `*`, so npm workspaces always link the local package and
internal version numbers never need to be kept in sync.

## Examples

### Bad

```json
// illustrative
"devDependencies": {
  "@repo/eslint-config": "1.0.0"
}
```

### Good

```json
// apps/api/package.json
"devDependencies": {
  "@repo/eslint-config": "*",
  "@repo/jest-presets": "*",
  "@repo/typescript-config": "*",
  // …
}
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json` or
`tools/*/package.json`, check for:

- [ ] An `@repo/*` dependency whose version is anything other than `"*"`
- [ ] Do not flag external dependencies (see `pin-exact-dependency-versions`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
